

import {Link} from 'react-router-dom'

export default function App() {
  return (
    <div>
      <h1 class="text-3xl font-bold underline">
        Hello world!
      </h1>
      AAA
        <a href="/">counter</a>
        <br />
        <Link to="/">counter</Link>
    </div>

  )

}

/*api 별로 장단점이 있기에 잘 알아보고 써야함 예를 들어 a태그 대신 link를 쓰면 링크 이동 시 여러개에 파일이 불필요하게 불러와지는 걸 방지할 수 있음 이렇게 효율적인 소프트웨어를 만들려는 게 기획서, 명세서에 보이게 하자! */
