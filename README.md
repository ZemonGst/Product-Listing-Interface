# Product Listing Interface

## Setup

1. Clone the repository to your local machine.
2. Navigate to the project directory.
3. Install dependencies using the command:
   ```bash
   bun install
   ```
4. Start the development server using the command:
   ```bash
   bun run dev
   ```
5. Open your browser and navigate to the local URL provided in the terminal.

## Application Flow

1. Initialization: The application mounts and the App component initializes state for products, loading, and error handling.
2. Data Fetching: A useEffect hook triggers an asynchronous call to the fetchProducts service located in src/services/api.js.
3. API Integration: The service sends a GET request to the FreeAPI public random products endpoint.
4. State Management: Upon a successful response, the raw product data is extracted and stored in the products state.
5. Rendering: The UI renders a stylized header and a grid container.
6. Component Display: Each product in the state is mapped to a product-card component which displays the thumbnail image, category tag, title, and price.
7. User Interaction: The interface provides hover effects for product cards and a click-responsive grab button for each item.
