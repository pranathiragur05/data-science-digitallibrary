import { Btn, Card } from './ui'

export function NotFound({ what }: { what: string }) {
  return (
    <div className="page">
      <Card className="notfound">
        <p className="kicker">404 · shelf empty</p>
        <h1 className="display">That {what} is not on the shelf.</h1>
        <p className="lede">
          The link may be out of date. Everything in the library is reachable from the index or with
          Ctrl + K.
        </p>
        <div className="hero-actions">
          <Btn to="/modules" icon="arrow">Module index</Btn>
          <Btn to="/" variant="outline">Back home</Btn>
        </div>
      </Card>
    </div>
  )
}
