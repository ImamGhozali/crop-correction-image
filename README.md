# Crop Correction Image Tool

A Next.js web application for image trimming and perspective correction. This tool allows you to load images, adjust crop boundaries using an interactive grid, apply perspective transformations, and download the corrected results.

## Features

- **Interactive Image Trimming**: Load images and adjust crop boundaries with draggable handles
- **Perspective Correction**: Apply perspective transformations to correct distorted images
- **Grid-Based Editing**: Visual grid overlay for precise crop area selection
- **Real-time Preview**: See the corrected image in real-time as you adjust the crop points
- **Image Download**: Export the corrected image in the desired format

## Technology Stack

- **Next.js 14.0.3** - React framework for production
- **OpenCV.js** - Image processing and perspective transformation
- **D3.js** - Interactive grid and handle manipulation
- **React 18** - UI framework
- **Numeric.js** - Mathematical computations for transformations

## Getting Started

### Prerequisites

- Node.js 18.14.0 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crop-correction-image
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory and add:
```env
IMAGE_API=<your-image-url>
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Load Image**: The application loads the image specified in the `IMAGE_API` environment variable.

2. **Load Grid**: Click the "load grid" button to display an interactive grid overlay on the image.

3. **Adjust Crop Points**: 
   - Drag the four corner handles to define the crop area
   - The grid will update in real-time to show the perspective transformation

4. **Apply Trimming**: Click the "trimming" button to apply the perspective correction and generate the corrected image.

5. **Download**: Click the "download" button to save the corrected image.

## Project Structure

```
src/
├── app/
│   ├── page.js          # Main page (renders Trimming component)
│   ├── layout.js        # App layout
│   └── globals.css      # Global styles
└── pages/
    ├── trimming/
    │   ├── index.js     # Trimming component (main functionality)
    │   └── Trimming.module.css
    └── _numeric-solve.min.js  # Numeric solver for transformations
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## How It Works

1. **Image Loading**: The application loads an image from the `IMAGE_API` environment variable.

2. **Grid Generation**: When "load grid" is clicked, a D3.js-based interactive grid is overlaid on the image with four draggable corner handles.

3. **Perspective Calculation**: As handles are dragged, the application calculates a perspective transformation matrix using numeric.js to map the selected crop area to a rectangular output.

4. **Image Processing**: When "trimming" is clicked, OpenCV.js applies the perspective transformation to correct the image based on the selected crop points.

5. **Output**: The corrected image is displayed and can be downloaded in the desired format.

## Environment Variables

- `IMAGE_API`: URL or path to the image you want to process

## Browser Compatibility

This application uses modern web APIs and requires a browser that supports:
- Canvas API
- ES6+ JavaScript features
- FileReader API

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenCV.js Documentation](https://docs.opencv.org/4.x/d5/d10/tutorial_js_root.html)
- [D3.js Documentation](https://d3js.org/)

## License

This project is private.
