# SpringBoot Backend Integration Guide

This guide explains how to integrate the Expert Network Platform frontend with your SpringBoot backend and Python AI services.

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│   Expert Network Frontend (Next.js)         │
│  ┌──────────┬──────────┬──────────┐        │
│  │  Client  │  Expert  │   Ops    │        │
│  └──────────┴──────────┴──────────┘        │
└─────────────────────────────────────────────┘
          ↓ API Calls (HTTP/REST)
┌─────────────────────────────────────────────┐
│   SpringBoot Backend API                    │
│  ┌──────────────────────────────────┐      │
│  │   REST Endpoints                 │      │
│  │   - /api/requests                │      │
│  │   - /api/experts                 │      │
│  │   - /api/engagements             │      │
│  │   - /api/payments                │      │
│  │   - /api/analytics               │      │
│  └──────────────────────────────────┘      │
│  ┌──────────────────────────────────┐      │
│  │   Services                       │      │
│  │   - RequestService               │      │
│  │   - ExpertService                │      │
│  │   - EngagementService            │      │
│  │   - PaymentService               │      │
│  └──────────────────────────────────┘      │
│  ┌──────────────────────────────────┐      │
│  │   Database (SQL)                 │      │
│  │   - PostgreSQL / MySQL           │      │
│  └──────────────────────────────────┘      │
└─────────────────────────────────────────────┘
          ↓ API Calls (gRPC/HTTP)
┌─────────────────────────────────────────────┐
│   Python AI Services                        │
│  ┌──────────────────────────────────┐      │
│  │   Expert Matching Algorithm      │      │
│  │   - ML Model (Phase 3)           │      │
│  │   - Recommendation Engine        │      │
│  └──────────────────────────────────┘      │
│  ┌──────────────────────────────────┐      │
│  │   Analytics Engine               │      │
│  │   - Performance Metrics          │      │
│  │   - Predictive Analytics         │      │
│  └──────────────────────────────────┘      │
└─────────────────────────────────────────────┘
```

## Step 1: Backend Setup

### SpringBoot Project Structure

```
springboot-backend/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/expertnetwork/
│       │       ├── config/
│       │       │   ├── CorsConfig.java
│       │       │   ├── SecurityConfig.java
│       │       │   └── AppConfig.java
│       │       ├── controller/
│       │       │   ├── RequestController.java
│       │       │   ├── ExpertController.java
│       │       │   ├── EngagementController.java
│       │       │   └── PaymentController.java
│       │       ├── service/
│       │       │   ├── RequestService.java
│       │       │   ├── ExpertService.java
│       │       │   ├── EngagementService.java
│       │       │   └── PaymentService.java
│       │       ├── repository/
│       │       │   ├── RequestRepository.java
│       │       │   ├── ExpertRepository.java
│       │       │   └── EngagementRepository.java
│       │       ├── entity/
│       │       │   ├── Request.java
│       │       │   ├── Expert.java
│       │       │   ├── Engagement.java
│       │       │   └── Payment.java
│       │       ├── dto/
│       │       │   ├── RequestDTO.java
│       │       │   ├── ExpertDTO.java
│       │       │   └── EngagementDTO.java
│       │       └── ExpertNetworkApplication.java
│       └── resources/
│           └── application.yml
└── pom.xml
```

### CORS Configuration

```java
// com/expertnetwork/config/CorsConfig.java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins(
                "http://localhost:3000",      // Client Portal
                "http://localhost:3001",      // Expert Portal
                "http://localhost:3002"       // Ops Dashboard
            )
            .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH")
            .allowedHeaders("*")
            .allowCredentials(true)
            .maxAge(3600);
    }
}
```

### Authentication Configuration

```java
// com/expertnetwork/config/SecurityConfig.java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors().and()
            .authorizeRequests()
                .antMatchers("/api/auth/**").permitAll()
                .antMatchers("/api/**").authenticated()
            .and()
            .formLogin().disable()
            .httpBasic();
        return http.build();
    }
}
```

## Step 2: API Endpoints

### Request Management

```java
// GET /api/requests - List all requests
@GetMapping("/requests")
public ResponseEntity<Page<RequestDTO>> getRequests(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    return ResponseEntity.ok(requestService.getRequests(page, size));
}

// POST /api/requests - Create new request
@PostMapping("/requests")
public ResponseEntity<RequestDTO> createRequest(@RequestBody CreateRequestDTO dto) {
    return ResponseEntity.status(201).body(requestService.createRequest(dto));
}

// GET /api/requests/{id} - Get request details
@GetMapping("/requests/{id}")
public ResponseEntity<RequestDTO> getRequest(@PathVariable String id) {
    return ResponseEntity.ok(requestService.getRequest(id));
}

// PUT /api/requests/{id} - Update request
@PutMapping("/requests/{id}")
public ResponseEntity<RequestDTO> updateRequest(
    @PathVariable String id,
    @RequestBody UpdateRequestDTO dto
) {
    return ResponseEntity.ok(requestService.updateRequest(id, dto));
}

// DELETE /api/requests/{id} - Delete request
@DeleteMapping("/requests/{id}")
public ResponseEntity<Void> deleteRequest(@PathVariable String id) {
    requestService.deleteRequest(id);
    return ResponseEntity.noContent().build();
}
```

### Expert Management

```java
// GET /api/experts - Search experts
@GetMapping("/experts")
public ResponseEntity<Page<ExpertDTO>> searchExperts(
    @RequestParam(required = false) String expertise,
    @RequestParam(defaultValue = "0") Double minRating,
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    return ResponseEntity.ok(expertService.searchExperts(expertise, minRating, page, size));
}

// GET /api/experts/{id} - Get expert profile
@GetMapping("/experts/{id}")
public ResponseEntity<ExpertDTO> getExpert(@PathVariable String id) {
    return ResponseEntity.ok(expertService.getExpert(id));
}

// PUT /api/experts/{id} - Update expert profile
@PutMapping("/experts/{id}")
public ResponseEntity<ExpertDTO> updateExpert(
    @PathVariable String id,
    @RequestBody UpdateExpertDTO dto
) {
    return ResponseEntity.ok(expertService.updateExpert(id, dto));
}
```

### Engagement Management

```java
// POST /api/engagements - Create engagement
@PostMapping("/engagements")
public ResponseEntity<EngagementDTO> createEngagement(
    @RequestBody CreateEngagementDTO dto
) {
    return ResponseEntity.status(201).body(engagementService.createEngagement(dto));
}

// GET /api/engagements - List engagements
@GetMapping("/engagements")
public ResponseEntity<Page<EngagementDTO>> getEngagements(
    @RequestParam(required = false) String status,
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    return ResponseEntity.ok(engagementService.getEngagements(status, page, size));
}

// PUT /api/engagements/{id}/status - Update engagement status
@PutMapping("/engagements/{id}/status")
public ResponseEntity<EngagementDTO> updateEngagementStatus(
    @PathVariable String id,
    @RequestBody StatusUpdateDTO dto
) {
    return ResponseEntity.ok(engagementService.updateStatus(id, dto.getStatus()));
}
```

### Payment Processing

```java
// POST /api/payments - Process payment
@PostMapping("/payments")
public ResponseEntity<PaymentDTO> processPayment(
    @RequestBody CreatePaymentDTO dto
) {
    return ResponseEntity.status(201).body(paymentService.processPayment(dto));
}

// GET /api/payments - List payments
@GetMapping("/payments")
public ResponseEntity<Page<PaymentDTO>> getPayments(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    return ResponseEntity.ok(paymentService.getPayments(page, size));
}
```

## Step 3: Frontend Integration

### Update API Service

```typescript
// apps/client/lib/api-service.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export class RequestService {
  static async getRequests(page = 0, size = 20) {
    const response = await fetch(
      `${API_BASE_URL}/api/requests?page=${page}&size=${size}`,
      {
        headers: {
          'Authorization': `Bearer ${getToken()}`,
          'Content-Type': 'application/json',
        },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch requests');
    return response.json();
  }

  static async createRequest(data: CreateRequestDTO) {
    const response = await fetch(`${API_BASE_URL}/api/requests`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create request');
    return response.json();
  }

  static async updateRequest(id: string, data: UpdateRequestDTO) {
    const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update request');
    return response.json();
  }

  static async deleteRequest(id: string) {
    const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
      },
    });
    if (!response.ok) throw new Error('Failed to delete request');
  }
}

export class ExpertService {
  static async searchExperts(expertise?: string, minRating?: number) {
    const params = new URLSearchParams();
    if (expertise) params.append('expertise', expertise);
    if (minRating) params.append('minRating', minRating.toString());

    const response = await fetch(
      `${API_BASE_URL}/api/experts?${params}`,
      {
        headers: {
          'Authorization': `Bearer ${getToken()}`,
        },
      }
    );
    if (!response.ok) throw new Error('Failed to search experts');
    return response.json();
  }

  static async getExpert(id: string) {
    const response = await fetch(`${API_BASE_URL}/api/experts/${id}`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch expert');
    return response.json();
  }
}

export class EngagementService {
  static async createEngagement(data: CreateEngagementDTO) {
    const response = await fetch(`${API_BASE_URL}/api/engagements`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create engagement');
    return response.json();
  }

  static async getEngagements(status?: string) {
    const params = new URLSearchParams();
    if (status) params.append('status', status);

    const response = await fetch(
      `${API_BASE_URL}/api/engagements?${params}`,
      {
        headers: {
          'Authorization': `Bearer ${getToken()}`,
        },
      }
    );
    if (!response.ok) throw new Error('Failed to fetch engagements');
    return response.json();
  }
}
```

### Replace Mock API Calls

```typescript
// Before: Using mock API
import { getRequests } from '@repo/mock';

// After: Using real API
import { RequestService } from '@/lib/api-service';

// Usage in components
export function RequestsPage() {
  const { data: requests, isLoading } = useSWR(
    '/api/requests',
    () => RequestService.getRequests()
  );

  // Rest of component...
}
```

## Step 4: Python AI Integration

### Expert Matching Service

```python
# expert_matching/app.py
from flask import Flask, request, jsonify
from sklearn.ensemble import RandomForestClassifier
import numpy as np

app = Flask(__name__)

@app.route('/match', methods=['POST'])
def match_experts():
    """Match experts to a request using ML model"""
    data = request.json
    request_features = extract_request_features(data)
    
    # Load trained model
    model = load_model('expert_matching_model.pkl')
    
    # Predict best matching experts
    matches = model.predict_proba(request_features)
    
    return jsonify({
        'matches': [
            {
                'expertId': expert_id,
                'score': float(score),
                'confidence': float(confidence)
            }
            for expert_id, score, confidence in matches
        ]
    })

@app.route('/train', methods=['POST'])
def train_model():
    """Train/update expert matching model"""
    # Load historical data from database
    training_data = load_training_data()
    
    # Train model
    model = RandomForestClassifier(n_estimators=100)
    model.fit(training_data['features'], training_data['labels'])
    
    # Save model
    save_model(model, 'expert_matching_model.pkl')
    
    return jsonify({'status': 'trained'})

def extract_request_features(request_data):
    """Extract features from request for ML model"""
    return np.array([
        hash(request_data['expertise']) % 100,
        request_data.get('budget', 0) / 1000,
        len(request_data.get('keywords', [])),
    ]).reshape(1, -1)
```

### Analytics Engine

```python
# analytics/app.py
from flask import Flask, jsonify
from datetime import datetime, timedelta
import pandas as pd

app = Flask(__name__)

@app.route('/analytics/engagement/<engagement_id>', methods=['GET'])
def get_engagement_analytics(engagement_id):
    """Get analytics for an engagement"""
    engagement = get_engagement(engagement_id)
    
    analytics = {
        'engagement_id': engagement_id,
        'duration_days': calculate_duration(engagement),
        'budget_utilization': calculate_budget_util(engagement),
        'expert_performance': calculate_performance(engagement),
        'client_satisfaction': calculate_satisfaction(engagement),
    }
    
    return jsonify(analytics)

@app.route('/analytics/platform', methods=['GET'])
def get_platform_analytics():
    """Get overall platform analytics"""
    time_period = request.args.get('period', '30d')
    
    analytics = {
        'total_requests': count_requests(time_period),
        'total_engagements': count_engagements(time_period),
        'total_revenue': calculate_revenue(time_period),
        'active_experts': count_active_experts(),
        'satisfaction_score': calculate_avg_satisfaction(),
        'trends': calculate_trends(time_period),
    }
    
    return jsonify(analytics)

def calculate_performance(engagement):
    """Calculate expert performance metrics"""
    return {
        'response_time': engagement['avgResponseTime'],
        'on_time_delivery': engagement['onTimeDelivery'],
        'quality_score': engagement['qualityScore'],
        'communication_rating': engagement['communicationRating'],
    }
```

## Step 5: Environment Configuration

### Frontend (.env)

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_ACTIVE_PHASES=phase1,phase2,phase3
```

### SpringBoot (application.yml)

```yaml
server:
  port: 8080
  servlet:
    context-path: /

spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/expert_network
    username: admin
    password: password
    driver-class-name: org.postgresql.Driver
  jpa:
    hibernate:
      ddl-auto: update
    database-platform: org.hibernate.dialect.PostgreSQL10Dialect

app:
  ai-service-url: http://localhost:5000
  stripe-api-key: sk_test_xxxxx
```

### Python AI Service

```env
FLASK_ENV=production
FLASK_APP=app.py
DATABASE_URL=postgresql://admin:password@localhost/expert_network_ai
MODEL_PATH=/models/expert_matching_model.pkl
```

## Step 6: Database Schema

### PostgreSQL Setup

```sql
-- Tables
CREATE TABLE requests (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  expertise VARCHAR(100),
  budget DECIMAL(10, 2),
  deadline TIMESTAMP,
  status VARCHAR(50),
  client_id UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE experts (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  expertise VARCHAR(100),
  hourly_rate DECIMAL(10, 2),
  rating DECIMAL(3, 2),
  years_of_experience INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE engagements (
  id UUID PRIMARY KEY,
  request_id UUID REFERENCES requests(id),
  expert_id UUID REFERENCES experts(id),
  title VARCHAR(255),
  status VARCHAR(50),
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  budget DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
  id UUID PRIMARY KEY,
  engagement_id UUID REFERENCES engagements(id),
  amount DECIMAL(10, 2),
  status VARCHAR(50),
  stripe_payment_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_requests_status ON requests(status);
CREATE INDEX idx_requests_client_id ON requests(client_id);
CREATE INDEX idx_experts_expertise ON experts(expertise);
CREATE INDEX idx_engagements_request_id ON engagements(request_id);
CREATE INDEX idx_engagements_expert_id ON engagements(expert_id);
```

## Deployment

### Docker Compose Setup

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: expert_network
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

  springboot:
    build: ./springboot-backend
    ports:
      - "8080:8080"
    depends_on:
      - postgres
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/expert_network

  python-ai:
    build: ./python-ai
    ports:
      - "5000:5000"
    depends_on:
      - postgres

  client:
    build: ./apps/client
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://springboot:8080

volumes:
  postgres_data:
```

---

**Integration Ready!** Your SpringBoot backend can now serve the Expert Network Platform frontend.
