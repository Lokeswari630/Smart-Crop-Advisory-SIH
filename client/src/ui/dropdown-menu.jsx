import React, { useContext, useEffect, useRef, useState } from "react";
import "./dropdown-menu.css";

const DropdownMenuContext = React.createContext(null);

const DropdownMenu = ({ children }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  const ctx = {
    open,
    setOpen,
    toggle: () => setOpen((v) => !v),
    close: () => setOpen(false),
  };

  return (
    <DropdownMenuContext.Provider value={ctx}>
      <div className="dropdown-menu" ref={rootRef}>
        {children}
      </div>
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = ({ asChild, children, ...props }) => {
  const ctx = useContext(DropdownMenuContext);
  const onClick = (e) => {
    if (typeof props.onClick === "function") props.onClick(e);
    ctx?.toggle?.();
  };

  if (asChild) {
    return React.cloneElement(children, { ...props, onClick });
  }
  return (
    <button {...props} onClick={onClick}>
      {children}
    </button>
  );
};

const DropdownMenuContent = ({ children, align, className }) => {
  const ctx = useContext(DropdownMenuContext);
  if (!ctx?.open) return null;

  return (
    <div className={`dropdown-content ${align === "end" ? "align-end" : ""} ${className || ""}`}>
      {children}
    </div>
  );
};

const DropdownMenuItem = ({ children, onClick, className }) => {
  const ctx = useContext(DropdownMenuContext);

  return (
    <button
      className={`dropdown-item ${className || ""}`}
      onClick={(e) => {
        if (typeof onClick === "function") onClick(e);
        ctx?.close?.();
      }}
    >
      {children}
    </button>
  );
};

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
};
