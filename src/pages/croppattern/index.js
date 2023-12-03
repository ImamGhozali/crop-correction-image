import React, { useEffect, useState, useRef } from "react";
import styles from './Crop.module.css';
import { relative } from "path";


const CropPattern = () => {
    const canvasRef = useRef(null);
    const imgRef = useRef(null);
    var patternList = new Array();
    var isDraggingList = new Array();
    var imageDiv = null;
    var x = 0;
    var y = 0;


    useEffect(() => {
        if (imgRef.current) {
            const imgWidth = imgRef.current.offsetWidth;
            const imgHeight = imgRef.current.offsetHeight;

            canvasRef.current.width = imgWidth;
            canvasRef.current.height = imgHeight;
            console.log('canvas width', imgWidth);
            console.log('canvas height', imgHeight);
            // const context = canvasRef.current.getContext('2d');
            // context.beginPath(); // Start the path
            // context.moveTo(50, 50); // Start point (x, y)
            // context.lineTo(250, 250); // End point (x, y)
            // context.strokeStyle = 'blue'; // Line color
            // context.lineWidth = 5; // Line width
            // context.stroke(); // Draw the line
        }
    }, [imgRef.current]);


    const rotate = (e) => {
        e.preventDefault();
        setRotationAngle((rotationAngle + 90) % 360);

        // imgRef.current.style.display = 'none';
        const img = imgRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotationAngle * Math.PI) / 180);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        ctx.restore();

    }


    const loadImage = (src) => {
        console.log('loadImage', src);
        // remove specific string
        let pattern = src.replace('http://localhost:3000', '');

        const canvas = canvasRef.current;
        // create image
        let image = document.createElement('img');
        image.style.width = canvas.width / 5 + 'px';
        image.style.top = canvas.height / 2.5 + 'px';
        image.style.left = canvas.width / 2.2 + 'px';
        image.style.position = 'absolute';
        image.style.zIndex = "100";
        image.src = pattern; // Replace with your image path
        document.getElementById('imageDiv').appendChild(image);

        // set imageDiv size
        imageDiv = document.getElementById('imageDiv');
        imageDiv.style.width = canvas.width + 'px';
        imageDiv.style.height = canvas.height + 'px';
        
        patternList.push(image);
        isDraggingList.push(false);
        addEventListener();
        
    }

    const addEventListener = () => {
        console.log('addEventListener ', patternList);
        patternList.forEach((pattern,index) => {
            pattern.addEventListener('mousedown', function (e) {
                console.log('mousedown');
                isDraggingList[index] = true;
                // subtract offset 
                x = pattern.offsetLeft - e.clientX;
                y = pattern.offsetTop - e.clientY;

            }, true);

            pattern.addEventListener('mouseup', function (e) {
                console.log('mouseup');
                isDraggingList[index] = false;
            }, true);

            imageDiv.addEventListener('mousemove', function (e) {
                console.log('mousemove');
                e.preventDefault();
                if (isDraggingList[index]) {
                    pattern.style.left = e.clientX + x + 'px';
                    pattern.style.top = e.clientY + y + 'px';
                    console.log('pattern.style.left', pattern.style.left);
                    console.log('pattern.style.top', pattern.style.top);
                }
            }, false);
        })
    
    }



    return (
        <div>
            <h1>Crop Pattern</h1>
            <div style={{ display: 'inline-flex', width: '100%' }}>
                <div style={{ borderStyle: 'solid', width: '25%', height: '500px', marginRight: '5%' }} >
                    <img onClick={(e) => loadImage(e.target.src)} style={{ width: '40%', margin: '10px' }} src="/pattern0.png" />
                    <img onClick={(e) => loadImage(e.target.src)} style={{ width: '40%', margin: '10px' }} src="/pattern1.png" />
                </div>
                <div id='imageDiv' className={styles.imageCanvasContainer}>
                    <img ref={imgRef} src="/kimono3.jpeg" alt="Overlay" onLoad={() => { }} />
                    <canvas
                        ref={canvasRef}
                    ></canvas>
                    {/* <button style={{ position: 'relative', marginTop: '48%' }} onClick={(e) => rotate(e)}>Rotate</button> */}

                </div>

            </div>


        </div>
    );
}

export default CropPattern;