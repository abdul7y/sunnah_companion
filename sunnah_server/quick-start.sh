#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "╔════════════════════════════════════════════════════════════╗"
echo "║     Sunnah Companion - GraphQL Backend Setup Script       ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Check if Node.js is installed
echo -e "${BLUE}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed${NC}"
    echo "Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) found${NC}"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm -v) found${NC}"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}✗ package.json not found${NC}"
    echo "Please run this script from the sunnah_server directory"
    exit 1
fi
echo -e "${GREEN}✓ package.json found${NC}"

# Install dependencies
echo -e "\n${BLUE}Installing dependencies...${NC}"
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo -e "\n${BLUE}Creating .env file...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created from .env.example${NC}"
fi

# Display next steps
echo -e "\n${BLUE}Setup Complete!${NC}"
echo -e "\n${GREEN}Next Steps:${NC}"
echo -e "1. Start the server:"
echo -e "   ${YELLOW}npm run dev${NC}        (development with auto-reload)"
echo -e "   ${YELLOW}npm start${NC}          (production mode)"
echo -e ""
echo -e "2. Open GraphQL Studio:"
echo -e "   ${YELLOW}http://localhost:4000/graphql${NC}"
echo -e ""
echo -e "3. Check server health:"
echo -e "   ${YELLOW}curl http://localhost:4000/health${NC}"
echo -e ""
echo -e "4. Run a sample query:"
echo -e "   ${YELLOW}curl -X POST http://localhost:4000/graphql \\${NC}"
echo -e "   ${YELLOW}  -H 'Content-Type: application/json' \\${NC}"
echo -e "   ${YELLOW}  -d '{\"query\": \"query { getSunnahGuidance(context: \\\"eating\\\") { contextName } }\"}' \\${NC}"
echo -e "   ${YELLOW}  | jq${NC}"
echo -e ""
echo -e "📚 Documentation:"
echo -e "   • README.md - Quick start & overview"
echo -e "   • ARCHITECTURE.md - System design & patterns"
echo -e "   • TESTING_GUIDE.md - Testing instructions"
echo -e "   • SAMPLE_QUERIES.graphql - GraphQL query examples"
echo -e ""
echo -e "${YELLOW}Happy coding! 🚀${NC}"
