import * as React from "react";

export interface DeckViewerProps {
  message?: string;
  style?: React.CSSProperties;
  className?: string;
}

export const DeckViewer: React.FC<DeckViewerProps> = ({
  message = "Deck Viewer Ready",
  style,
  className,
}) => {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0F1113",
        color: "#EDEFF2",
        fontFamily: "Inter, system-ui, sans-serif",
        fontSize: 24,
        fontWeight: 700,
        ...style,
      }}
    >
      {message}
    </div>
  );
};

export default DeckViewer;
