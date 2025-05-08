# Workflow Agent

A flexible business workflow automation agent that combines LLM-powered automation with a modern web interface.

## Features

- Workflow Engine for orchestrating complex business processes
- Plugin system for custom tools and integrations
- Web dashboard for monitoring and management
- Support for parallel execution and conditional branching
- Built-in document processing and data integration capabilities

## Getting Started

1. Install Python dependencies:
   ```bash
   uv pip install -r requirements.txt
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. In a separate terminal, start the Python agent:
   ```bash
   python cli.py
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the dashboard

## Project Structure

- `/src/core` - Core workflow engine and execution logic
- `/src/types` - TypeScript type definitions
- `/src/components` - React components for the dashboard
- `/src/tools` - Custom tool implementations
- `/tools` - Python agent tools and implementations
- `/utils` - Shared Python utilities
- `/prompts` - LLM prompt templates and configurations

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request