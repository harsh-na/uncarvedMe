import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { handleFilter } from "../../Store/filterSlice";
import { BsFilter, BsList, BsX } from "react-icons/bs";
import styles from "./NavigationBar.module.css";

const pages = ["About", "Experience", "Projects", "Skills", "Certifications", "Achievements", "Education"];

export default function NavigationBar() {
  const compact = useSelector(state => state.filterSlice.filter);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <button aria-label="Compact view" aria-pressed={compact} title="Toggle compact view"
        onClick={() => dispatch(handleFilter(!compact))}>
        <BsFilter /> {compact ? "CARVED ME" : "UNCARVED ME"}
      </button>
      <button className={styles.toggle} aria-label="Navigation" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <BsX /> : <BsList />}
      </button>
      <nav id="navigation" className={open ? styles.open : undefined}>
        {pages.map(page => (
          <a key={page} href={"#" + page} onClick={() => setOpen(false)}>{page}</a>
        ))}
      </nav>
    </header>
  );
}
