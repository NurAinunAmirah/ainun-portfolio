
## Introduction

I wanted to build an AI assistant. Not simply another application that sends a prompt to an external AI service and displays the response, but something I could operate locally, understand internally and gradually improve through experimentation.

That idea became ELYSIAN.

The project started with a relatively straightforward objective: develop an intelligent assistant capable of providing relevant answers, understanding different types of questions and communicating with users through text and voice.

## The Initial Idea

The original vision was to create an assistant that could provide useful answers across several areas:

- Medicine and health-related information.
- Technology and software engineering.
- Cybersecurity.
- News analysis and interpretation.

I wanted ELYSIAN to do more than produce responses that sounded convincing. It needed to distinguish between established information, assumptions and uncertainty.

## Working Within Hardware Limitations

One of the first engineering considerations was hardware. My development machine had the following specifications:

| Component | Specification |
|---|---|
| GPU | NVIDIA RTX 3060 Laptop GPU — 6 GB |
| RAM | 16 GB |
| CPU | AMD Ryzen 7 5800H |

These specifications influenced almost every technical decision.

## Preparing the Training Dataset

I prepared a structured dataset containing 300 examples across four subject areas.

| Domain | Training examples |
|---|---:|
| News | 64 |
| Technology | 64 |
| Medicine | 48 |
| Cybersecurity | 64 |
| **Total** | **240** |

## Designing the Application Architecture

The application was separated into three main layers.

### Frontend — React

The frontend provided the user-facing interface for text interaction and voice input.

### Application Backend — Spring Boot

Spring Boot acted as the application API layer.

### AI Service — Python and FastAPI

The Python service handled AI-related operations.

### System Architecture

\`\`\`text
             USER
               |
               v
         REACT FRONTEND
               |
               v
         SPRING BOOT API
               |
               v
         FASTAPI SERVICE
               |
               v
       LOCAL LANGUAGE MODEL
              (Qwen)
\`\`\`

## Where ELYSIAN Stands

ELYSIAN became a working local AI assistant prototype combining local inference, experimental fine-tuning, backend APIs, frontend integration and voice processing.
