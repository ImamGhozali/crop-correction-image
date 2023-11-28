import React, { useEffect, useState, useRef } from "react";
import styles from './Crop.module.css';


const CropPattern = () => {
    const canvasRef = useRef(null);
    const imgRef = useRef(null);


    useEffect(() => {
        if (imgRef.current) {
            const imgWidth = imgRef.current.offsetWidth;
            const imgHeight = imgRef.current.offsetHeight;

            canvasRef.current.width = imgWidth;
            canvasRef.current.height = imgHeight;

            // const context = canvasRef.current.getContext('2d');
            // context.beginPath(); // Start the path
            // context.moveTo(50, 50); // Start point (x, y)
            // context.lineTo(250, 250); // End point (x, y)
            // context.strokeStyle = 'blue'; // Line color
            // context.lineWidth = 5; // Line width
            // context.stroke(); // Draw the line
        }
    }, [imgRef.current]);


    return (
        <div>
            <h1>Crop Pattern</h1>
            <div className={styles.imageCanvasContainer}>
                <img ref={imgRef} src="/kimono3.jpeg" alt="Overlay" onLoad={() => { }} />
                <canvas ref={canvasRef}></canvas>
            </div>
        </div>
    );
}

export default CropPattern;