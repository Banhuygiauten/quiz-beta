import React from "react";
import styles from "./Footer.module.scss";
import classNames from "classnames/bind";
import logo2 from "../assets/logo2.svg";

const cx = classNames.bind(styles);

const Footer = () => {
  return (
    <footer className={cx("footer")}>
      <div className={cx("footer-container")}>
        <div className={cx("footer-logo")}>
          <img src={logo2} alt="Quizz Logo" />
        </div>

        <div className={cx("footer-column")}>
          <h3>Về Quizz</h3>
          <p>
            Tất cả các trò chơi và câu đố trên trang web Quizz đều được thiết kế
            để giúp bạn giải trí và rèn luyện trí tuệ của mình. Trang web cung
            cấp nhiều thể loại trò chơi khác nhau như câu đố, trò chơi giải đố,
            trò chơi tìm điểm khác nhau và nhiều hơn nữa.
          </p>
        </div>

        <div className={cx("footer-column")}>
          <h3>Địa chỉ</h3>
          <p>
            Tầng 8, Tòa nhà đa năng ICON4, 243A Đê La Thành, Phường Láng Thượng,
            Quận Đống Đa, Hà Nội
          </p>
          <p>© 2023 Cốc Cốc.</p>
        </div>
      </div>

      <div className={cx("footer-bottom")}>
        © {new Date().getFullYear()} Quizz. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
