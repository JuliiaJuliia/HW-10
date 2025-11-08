import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./CatImage.module.css";

const CatImage = () => {
  const [catUrl, setCatUrl] = useState("");

  const fetchCat = async () => {
    try {
      const response = await axios.get("https://api.thecatapi.com/v1/images/search");
      setCatUrl(response.data[0].url);
    } catch (error) {
      console.error("Ошибка загрузки изображения:", error);
    }
  };

  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Случайный котик 😺</h1>

      {catUrl && <img className={styles.image} src={catUrl} alt="Cat" />}

      <button className={styles.button} onClick={fetchCat}>
        Показать другого котика
      </button>
    </div>
  );
};

export default CatImage;
