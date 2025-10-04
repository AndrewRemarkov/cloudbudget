import './Hero.scss'
import Button from '@/components/Button'

export default () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <h1 className="hero__title h1">CloudBudget</h1>
        <div className="hero__description">
          <p>
            Управление бюджетом в для всех. <br/>
            Всего 69,95 € в месяц после 7-дневной
            пробной версии за 4,99 €
          </p>
        </div>
        <Button className="hero__button" href="#">Попробовать</Button>
      </div>
    </section>
  )
}
