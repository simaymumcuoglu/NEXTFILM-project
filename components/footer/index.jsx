import React from 'react'
import Link from 'next/link'
import style from "../footer/styles.module.css"

function Footer() {
  return (
    <footer className={style.footer}>
      Made with &#10084; by&nbsp;
      <Link href="https://www.linkedin.com/in/sila-simay-mumcuoglu-6bb058215/?locale=tr_TR" target="_blank">
      Simay Mumcuoglu
      </Link>
    </footer>
  )
}

export default Footer