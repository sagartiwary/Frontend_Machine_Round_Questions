import React, { useCallback, useState } from "react";
import style from "./style/SortableList.module.css";

const SortableList = () => {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);

  const handleSort = useCallback((order) => {
    setList((pre) => {
      const sortedList = [...pre];
      sortedList.sort((a, b) => {
        if (order === "asc") {
          return a.localeCompare(b);
        } else {
          return b.localeCompare(a);
        }
      });

      return sortedList;
    });
  }, []);

  const handleAdd = () => {
    if (item) {
      setList((pre) => {
        return [...pre, item];
      });
    }
    setItem("");
  };

  return (
    <main className={style.page}>
      <section className={style.card}>
        <div className={style.header}>
          <span className={style.eyebrow}>Organize your ideas</span>
          <h1>Sortable List</h1>
          <p>Add items and arrange them alphabetically in one click.</p>
        </div>

        <div className={style.addRow}>
          <input
            type="text"
            placeholder="Add a new item"
            onChange={(e) => setItem(e.target.value)}
            value={item}
            aria-label="New list item"
          />
          <button
            className={style.addButton}
            type="button"
            onClick={handleAdd}
          >
            Add item
          </button>
        </div>

        <div className={style.sortControls}>
          <span>Sort by</span>
          <div className={style.buttonGroup}>
            <button type="button" onClick={() => handleSort("asc")}>
              A to Z
            </button>
            <button type="button" onClick={() => handleSort("desc")}>
              Z to A
            </button>
          </div>
        </div>

        <div className={style.listSection}>
          <div className={style.listHeader}>
            <h2>Your items</h2>
            <span className={style.count}>{list.length}</span>
          </div>

          {list.length > 0 ? (
            <ul className={style.list}>
              {list.map((item, index) => {
                return (
                  <li key={index}>
                    <span className={style.itemNumber}>{index + 1}</span>
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className={style.emptyState}>
              <span>+</span>
              <p>Your list is empty</p>
              <small>Add your first item above to get started.</small>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default SortableList;
