# PDF Citation Highlighter

A React application built with Next.js that displays a PDF document and highlights specific text sections when corresponding citations are clicked.

## Features

- **PDF Display**: Renders PDF documents using `react-pdf` and `pdfjs-dist`
- **Interactive Citations**: Click on citation badges to highlight corresponding text in the PDF
- **Text-Based Highlighting**: Uses PDF.js to search and locate text dynamically
- **Responsive UI**: Modern, clean interface using Tailwind CSS v4
- **TypeScript**: Fully typed for better developer experience

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **PDF Rendering**: react-pdf v10, pdfjs-dist v5
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/
    Components/
      PdfHighlighter.tsx  # Main component with PDF viewer and highlighting logic
    page.tsx               # Root page component
    layout.tsx             # Root layout
    globals.css            # Global styles with Tailwind
  public/
    Report.pdf            # Sample PDF document
```

## How It Works

The application uses PDF.js to:
1. Load and render PDF pages
2. Extract text content from each page
3. Search for matching text strings when citations are clicked
4. Calculate precise coordinates for highlighting
5. Render yellow highlight overlays on the corresponding PDF text

## Highlights

- **No DOM Manipulation**: All highlighting is done through React state and CSS
- **Dynamic Text Search**: Locates text positions programmatically from PDF content
- **Client-Side Rendering**: Uses Next.js dynamic imports to handle react-pdf client-side requirements
- **Type-Safe**: Full TypeScript implementation

## License

MIT

