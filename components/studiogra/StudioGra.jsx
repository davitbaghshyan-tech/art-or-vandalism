
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StudioGra.module.css";

const WIDTH = 1600;
const HEIGHT = 900;

const COLORS = [
  "#ff3131",
  "#ff7a00",
  "#ffe600",
  "#39e75f",
  "#00d9ff",
  "#2764ff",
  "#a855f7",
  "#ff4fd8",
  "#ffffff",
  "#111111",
];

const TEXT_COLORS = [
  "#ffffff", "#f5f5f5", "#d9d9d9", "#999999", "#222222",
  "#000000", "#ff3131", "#ff7043", "#ff7a00", "#ffc107",
  "#ffe600", "#c6ff00", "#39e75f", "#00c853", "#00d9ff",
  "#00a6ff", "#2764ff", "#3949ab", "#7c4dff", "#a855f7",
  "#e040fb", "#ff4fd8", "#ff80ab", "#795548", "#a1887f",
  "#00897b", "#26a69a", "#80cbc4",
];

export default function StudioGra() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef(null);
  const historyRef = useRef([]);
  const historyIndexRef = useRef(-1);
  const textDragRef = useRef(null);
  const textItemsRef = useRef([]);

  const [tool, setTool] = useState("spray");
  const [color, setColor] = useState("#ff3131");
  const [size, setSize] = useState(35);

  const [background, setBackground] = useState("#dedbd2");
  const [bgImage, setBgImage] = useState("");

  const [texts, setTexts] = useState([]);
  const [selectedText, setSelectedText] = useState(null);

  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    textItemsRef.current = texts;
  }, [texts]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    saveSnapshot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncTexts = (next) => {
    textItemsRef.current = next;
    setTexts(next);
  };

  const updateHistoryButtons = () => {
    setCanUndo(historyIndexRef.current > 0);
    setCanRedo(
      historyIndexRef.current < historyRef.current.length - 1
    );
  };

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const snapshot = {
      drawing: canvas.toDataURL(),
      texts: textItemsRef.current.map((item) => ({ ...item })),
    };

    const nextHistory = historyRef.current.slice(
      0,
      historyIndexRef.current + 1
    );

    nextHistory.push(snapshot);

    if (nextHistory.length > 40) {
      nextHistory.shift();
    }

    historyRef.current = nextHistory;
    historyIndexRef.current = nextHistory.length - 1;

    updateHistoryButtons();
  };

  const restoreSnapshot = (index) => {
    const snapshot = historyRef.current[index];
    const canvas = canvasRef.current;

    if (!snapshot || !canvas) return;

    const ctx = canvas.getContext("2d");
    const image = new Image();

    image.onload = () => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.drawImage(image, 0, 0);
      syncTexts(snapshot.texts.map((item) => ({ ...item })));
    };

    image.src = snapshot.drawing;
    historyIndexRef.current = index;
    updateHistoryButtons();
  };

  const undo = () => {
    if (historyIndexRef.current <= 0) return;
    restoreSnapshot(historyIndexRef.current - 1);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) {
      return;
    }

    restoreSnapshot(historyIndexRef.current + 1);
  };

  const getCanvasPosition = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: ((event.clientX - rect.left) / rect.width) * WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
    };
  };

  const drawSpray = (ctx, x, y, previousX, previousY) => {
    const distance =
      previousX === undefined
        ? 0
        : Math.hypot(x - previousX, y - previousY);

    const steps = Math.max(1, Math.ceil(distance / 7));
    const radius = size;

    for (let step = 0; step <= steps; step++) {
      const progress = step / steps;

      const centerX =
        previousX === undefined
          ? x
          : previousX + (x - previousX) * progress;

      const centerY =
        previousY === undefined
          ? y
          : previousY + (y - previousY) * progress;

      const particles = Math.max(45, Math.round(size * 2.2));

      for (let i = 0; i < particles; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.random() * radius;

        const px = centerX + Math.cos(angle) * spread;
        const py = centerY + Math.sin(angle) * spread;

        const particleSize = Math.random() * 3.2 + 0.7;

        ctx.globalAlpha = Math.random() * 0.55 + 0.2;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, particleSize, 0, Math.PI * 2);
        ctx.fill();
      }

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius
      );

      gradient.addColorStop(0, `${color}55`);
      gradient.addColorStop(0.55, `${color}22`);
      gradient.addColorStop(1, `${color}00`);

      ctx.globalAlpha = 0.45;
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  };

  const drawDrip = (ctx, x, y, previousX, previousY) => {
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = Math.max(4, size / 3);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(previousX ?? x, previousY ?? y);
    ctx.lineTo(x, y);
    ctx.stroke();

    const dripCount = Math.max(1, Math.floor(size / 18));

    for (let i = 0; i < dripCount; i++) {
      const offset = (Math.random() - 0.5) * size;
      const dripLength = Math.random() * size * 2 + size;

      ctx.beginPath();
      ctx.moveTo(x + offset, y);
      ctx.lineTo(x + offset, y + dripLength);
      ctx.lineWidth = Math.max(2, size / 9);
      ctx.stroke();
    }
  };

  const drawSegment = (x, y, previousX, previousY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.lineWidth = size * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(0,0,0,1)";

      ctx.beginPath();
      ctx.moveTo(previousX ?? x, previousY ?? y);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.globalCompositeOperation = "source-over";
      return;
    }

    if (tool === "spray") {
      drawSpray(ctx, x, y, previousX, previousY);
    }

    if (tool === "drip") {
      drawDrip(ctx, x, y, previousX, previousY);
    }
  };

  const startDrawing = (event) => {
    if (tool === "text") return;

    event.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(event.pointerId);

    const position = getCanvasPosition(event);

    drawingRef.current = true;
    lastRef.current = position;

    setStarted(true);
    drawSegment(position.x, position.y);
  };

  const draw = (event) => {
    if (!drawingRef.current) return;

    event.preventDefault();

    const position = getCanvasPosition(event);

    drawSegment(
      position.x,
      position.y,
      lastRef.current.x,
      lastRef.current.y
    );

    lastRef.current = position;
  };

  const stopDrawing = (event) => {
    if (!drawingRef.current) return;

    drawingRef.current = false;
    lastRef.current = null;

    if (
      event?.currentTarget?.hasPointerCapture?.(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    saveSnapshot();
  };

  const addText = () => {
    const id = crypto.randomUUID();

    const newText = {
      id,
      value: "YOUR TEXT",
      x: WIDTH / 2,
      y: HEIGHT / 2,
      color,
      fontSize: 90,
    };

    const next = [...textItemsRef.current, newText];

    syncTexts(next);
    setSelectedText(id);
    setStarted(true);
    setTool("text");

    saveSnapshot();
  };

  const editText = (id, value) => {
    const next = textItemsRef.current.map((item) =>
      item.id === id ? { ...item, value } : item
    );

    syncTexts(next);
    saveSnapshot();
  };

  const changeSelectedTextColor = (newColor) => {
    if (!selectedText) return;

    const next = textItemsRef.current.map((item) =>
      item.id === selectedText
        ? { ...item, color: newColor }
        : item
    );

    syncTexts(next);
    saveSnapshot();
  };

  // Clicking text while using another tool selects it and switches
  // to Text mode. A second click lets you drag it.
  const moveTextStart = (event, id) => {
    event.stopPropagation();
    event.preventDefault();

    if (tool !== "text") {
      setSelectedText(id);
      setTool("text");
      return;
    }

    const position = getCanvasPosition(event);

    const item = textItemsRef.current.find(
      (textItem) => textItem.id === id
    );

    if (!item) return;

    setSelectedText(id);

    textDragRef.current = {
      id,
      offsetX: position.x - item.x,
      offsetY: position.y - item.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveText = (event) => {
    if (!textDragRef.current) return;

    const position = getCanvasPosition(event);
    const { id, offsetX, offsetY } = textDragRef.current;

    const next = textItemsRef.current.map((item) =>
      item.id === id
        ? {
            ...item,
            x: position.x - offsetX,
            y: position.y - offsetY,
          }
        : item
    );

    syncTexts(next);
  };

  const moveTextEnd = (event) => {
    if (!textDragRef.current) return;

    textDragRef.current = null;

    if (
      event?.currentTarget?.hasPointerCapture?.(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    saveSnapshot();
  };

  const changeBackground = (newColor) => {
    setBackground(newColor);
    setBgImage("");
  };

  const uploadBackground = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setMessage("Image must be smaller than 8 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setBgImage(reader.result);
      setMessage("");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    syncTexts([]);
    setSelectedText(null);

    saveSnapshot();
  };

  const download = () => {
    const output = document.createElement("canvas");

    output.width = WIDTH;
    output.height = HEIGHT;

    const ctx = output.getContext("2d");

    const finish = () => {
      const drawing = new Image();

      drawing.onload = () => {
        ctx.drawImage(drawing, 0, 0);

        textItemsRef.current.forEach((item) => {
          ctx.fillStyle = item.color;
          ctx.font = `900 ${item.fontSize}px Arial`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          ctx.fillText(item.value, item.x, item.y);
        });

        const link = document.createElement("a");
        link.download = "studiogra-artwork.png";
        link.href = output.toDataURL("image/png");
        link.click();
      };

      drawing.src = canvasRef.current.toDataURL();
    };

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    if (!bgImage) {
      finish();
      return;
    }

    const image = new Image();

    image.onload = () => {
      const scale = Math.max(
        WIDTH / image.width,
        HEIGHT / image.height
      );

      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;

      ctx.drawImage(
        image,
        (WIDTH - drawWidth) / 2,
        (HEIGHT - drawHeight) / 2,
        drawWidth,
        drawHeight
      );

      finish();
    };

    image.onerror = () => {
      setMessage("Could not load the background image.");
    };

    image.src = bgImage;
  };

  const selectedTextItem = texts.find(
    (item) => item.id === selectedText
  );

  return (
    <main className={styles.page}>
      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>CREATIVE PLAYGROUND</span>
          <h1>STUDIOGRA<span>.</span></h1>
          <p>Make something that deserves to be seen.</p>
        </div>
      </header>

      <section className={styles.editor}>
        <aside className={styles.toolbar}>
          <div className={styles.toolGroup}>
            <span className={styles.groupLabel}>TOOLS</span>

            <button
              className={`${styles.toolButton} ${
                tool === "spray" ? styles.selected : ""
              }`}
              onClick={() => setTool("spray")}
              type="button"
            >
              <span>✺</span>
              Spray
            </button>

            <button
              className={`${styles.toolButton} ${
                tool === "drip" ? styles.selected : ""
              }`}
              onClick={() => setTool("drip")}
              type="button"
            >
              <span>💧</span>
              Drip
            </button>

            <button
              className={`${styles.toolButton} ${
                tool === "eraser" ? styles.selected : ""
              }`}
              onClick={() => setTool("eraser")}
              type="button"
            >
              <span className={styles.eraserIcon}>▰</span>
              Eraser
            </button>

            <button
              className={`${styles.toolButton} ${
                tool === "text" ? styles.selected : ""
              }`}
              onClick={() => {
                setTool("text");
                addText();
              }}
              type="button"
            >
              <span>T</span>
              Text
            </button>
          </div>

          <div className={styles.toolGroup}>
            <span className={styles.groupLabel}>SIZE</span>

            <input
              className={styles.range}
              type="range"
              min="8"
              max="90"
              value={size}
              onChange={(event) =>
                setSize(Number(event.target.value))
              }
            />

            <span className={styles.sizeValue}>{size}px</span>
          </div>

          <div className={styles.toolGroup}>
            <span className={styles.groupLabel}>COLORS</span>

            <div className={styles.swatches}>
              {COLORS.map((itemColor) => (
                <button
                  key={itemColor}
                  type="button"
                  aria-label={`Select ${itemColor}`}
                  className={`${styles.swatch} ${
                    color === itemColor ? styles.swatchActive : ""
                  }`}
                  style={{ backgroundColor: itemColor }}
                  onClick={() => setColor(itemColor)}
                />
              ))}

              <label className={styles.customColor}>
                <input
                  type="color"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                />
                +
              </label>
            </div>
          </div>

          {selectedTextItem && (
            <div className={styles.toolGroup}>
              <span className={styles.groupLabel}>TEXT COLOR</span>

              <div className={styles.textColorPalette}>
                {TEXT_COLORS.map((itemColor) => (
                  <button
                    key={itemColor}
                    type="button"
                    aria-label={`Set text colour to ${itemColor}`}
                    title={itemColor}
                    className={`${styles.swatch} ${
                      selectedTextItem.color === itemColor
                        ? styles.swatchActive
                        : ""
                    }`}
                    style={{ backgroundColor: itemColor }}
                    onClick={() =>
                      changeSelectedTextColor(itemColor)
                    }
                  />
                ))}

                <label className={styles.customColor}>
                  <input
                    type="color"
                    value={selectedTextItem.color}
                    onChange={(event) =>
                      changeSelectedTextColor(event.target.value)
                    }
                  />
                  +
                </label>
              </div>

              <span className={styles.sizeValue}>
                Selected text
              </span>
            </div>
          )}
        </aside>

        <div className={styles.wallWrap}>
          <div className={styles.wallTop}>
            <span>THE WALL</span>
            <span>1600 × 900</span>
          </div>

          <div
            className={styles.wall}
            style={{
              backgroundColor: background,
              backgroundImage: bgImage
                ? `url(${bgImage})`
                : "none",
            }}
            onPointerMove={moveText}
            onPointerUp={moveTextEnd}
            onPointerCancel={moveTextEnd}
          >
            <canvas
              ref={canvasRef}
              className={styles.canvas}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />

            {!started && (
              <div className={styles.canvasHint}>
                <span>START MAKING YOUR MARK</span>
                <p>Choose a tool and touch the wall.</p>
              </div>
            )}

            {texts.map((item) => (
              <div
                key={item.id}
                className={`${styles.textItem} ${
                  tool === "text" && selectedText === item.id
                    ? styles.textSelected
                    : ""
                }`}
                style={{
                  left: `${(item.x / WIDTH) * 100}%`,
                  top: `${(item.y / HEIGHT) * 100}%`,
                  color: item.color,
                  fontSize: `clamp(16px, ${
                    (item.fontSize / WIDTH) * 100
                  }vw, ${item.fontSize}px)`,
                }}
                onPointerDown={(event) =>
                  moveTextStart(event, item.id)
                }
                onDoubleClick={() => {
                  const value = window.prompt(
                    "Edit your text:",
                    item.value
                  );

                  if (value !== null) {
                    editText(item.id, value);
                  }
                }}
              >
                {item.value}

                {tool === "text" && selectedText === item.id && (
                  <span className={styles.moveLabel}>
                    DRAG TO MOVE · DOUBLE-CLICK TO EDIT
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.bottomControls}>
        <div className={styles.backgroundControls}>
          <span className={styles.groupLabel}>BACKGROUND</span>

          <label className={styles.backgroundPicker}>
            <input
              type="color"
              value={background}
              onChange={(event) =>
                changeBackground(event.target.value)
              }
            />
            <span
              className={styles.backgroundPreview}
              style={{ backgroundColor: background }}
            />
            Color
          </label>

          <label className={styles.uploadButton}>
            <input
              type="file"
              accept="image/*"
              onChange={uploadBackground}
            />
            <span>＋</span>
            Upload image
          </label>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={undo}
            disabled={!canUndo}
          >
            ↶ Undo
          </button>

          <button
            type="button"
            className={styles.actionButton}
            onClick={redo}
            disabled={!canRedo}
          >
            ↷ Redo
          </button>

          <button
            type="button"
            className={styles.actionButton}
            onClick={clearCanvas}
          >
            Clear
          </button>

          <button
            type="button"
            className={styles.downloadButton}
            onClick={download}
          >
            ↓ Download PNG
          </button>
        </div>
      </section>

      {message && <p className={styles.message}>{message}</p>}

      <p className={styles.note}>
        Your background stays safe. The eraser only removes your artwork.
      </p>
    </main>
  );
}
