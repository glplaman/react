import { useParams, useNavigate } from "react-router"
import Masonry from 'react-masonry-css'
import dayjs from "dayjs"

const Test = () => {
  let { num } = useParams()
  const nav = useNavigate()
  return (
    <>
      <div>{dayjs().format('YYYY-MM-DD HH:mm:ss')}</div>
      <p>test</p>
      <p>{num}</p>

      <button onClick={() => nav('/center')}>to Center</button>
      <Masonry
        breakpointCols={{
          default: 4,
          1100: 3,
          700: 2,
          500: 1
        }}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column">
        {/* array of JSX items */}
        <div>Lorem ipsum dolor sit amet.</div>
        <div>Voluptate at impedit alias natus!</div>
        <div>Veniam odit voluptates error architecto.</div>
        <div>Excepturi quae autem libero esse.</div>
        <div>Quo qui itaque facere odit.</div>
        <div>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum amet magni quam error eos delectus distinctio autem alias sint ratione?</div>
        <div>Nemo, in. Numquam praesentium, culpa corporis quis minima fugiat similique libero nesciunt nostrum assumenda atque. Rem aliquam inventore fugit veritatis?</div>
        <div>Tenetur adipisci perspiciatis atque. Deserunt, quasi asperiores aspernatur quaerat harum ad commodi accusantium aperiam rem libero, et tempore ex id.</div>
        <div>Cupiditate explicabo earum excepturi nostrum nihil suscipit, unde a odit atque accusamus repellat. Vitae id sed sapiente amet incidunt ipsum.</div>
        <div>Aliquam, ullam voluptas quidem ipsum eveniet, perferendis earum maxime corporis non eius eaque quam perspiciatis temporibus soluta vel officia. Rerum!</div>
        <div>Dolorum vero dolore tenetur asperiores unde quis, qui officiis voluptatibus ratione accusantium repudiandae impedit consequuntur. Quidem architecto rem quibusdam impedit.</div>
      </Masonry>
    </>
  )
}

export default Test
