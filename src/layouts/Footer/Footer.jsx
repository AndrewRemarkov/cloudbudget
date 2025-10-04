import './Footer.scss'

export default () => {
  const currentDate = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__address">
          <h4 className="footer__address-title">Адрес</h4>
          <address className="footer__address-info">
            <div>Pipang Ltd, Griva Digeni,</div>
            <div>81-83 Jacovides Tower, 1st Floor</div>
            <div>1090 Picosia USA</div>
          </address>
        </div>
        <p className="footer__copy">
          <small>Copyright {currentDate} CloudBudget</small>
        </p>
      </div>
    </footer>
  )
}
