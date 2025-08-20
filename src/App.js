import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function Header(props) {
  return (
    <header>
      <h1>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault(); //기본동작을 방지해서, 클릭해도 리로드가 되지 않음
            props.onChangeMode();
          }}
        >
          {props.title}
        </a>
      </h1>
    </header>
  );
}

function Navigation(props) {
  const list = [];
  for (let i = 0; i < props.topics.length; i++) {
    let t = props.topics[i];
    list.push(
      //key는 React가 리스트 요소를 효율적으로 업데이트하고, 버그 없이 추적하기 위한 고유 식별자.
      <li key={t.id}>
        <a
          id={t.id} //태그의 속성을 통해 들어온 onChangeMode의 id는 문자열 id로 됨.
          href={`/read` + t.id}
          onClick={function (event) {
            {
              event.preventDefault();
              props.onChangeMode(Number(event.target.id)); //이벤트를 유발 시킨 타겟을 가리킴
            }
          }}
        >
          {' '}
          {t.title}{' '}
        </a>
      </li>
    );
  }

  return (
    <nav>
      <ol>{list}</ol>
    </nav>
  );
}

function Article(props) {
  return (
    <article>
      <h2>{props.title}</h2>
      {props.body}
    </article>
  );
}
function Create(props) {
  return (
    <article>
      <h2>Create</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const title = event.target.title.value;
          const body = event.target.body.value;
          props.onCreate(title, body);
        }}
      >
        <p>
          <input type="text" name="title" placeholder="title"></input>
        </p>
        <p>
          <textarea name="body" placeholder="please input text"></textarea>
        </p>
        <p>
          <input type="submit" value="CREATE"></input>
        </p>
      </form>
    </article>
  );
}

function Update(props) {
  const [title, setTitle] = useState(props.title);
  const [body, setBody] = useState(props.body);

  return (
    <article>
      <h2>UPDATE</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const title = event.target.title.value;
          const body = event.target.body.value;
          props.onUpdate(title, body);
        }}
      >
        <p>
          <input
            type="text"
            name="title"
            placeholder="title"
            value={title}
            onChange={event =>{ setTitle(event.target.value)}}
          ></input>
        </p>
        <p>
          <textarea
            name="body"
            placeholder="please input text"
            value={body}
            onChange={event=>{setBody(event.target.value)}}
          ></textarea>
        </p>
        <p>
          <input type="submit" value="UPDATE"></input>
        </p>
      </form>
    </article>
  );
}

function App() {
  const [mode, setMode] = useState('WELCOME');
  const [id, setId] = useState(null);
  const [nextId, setNextId] = useState(4);
  let content = null;
  let contextContorl = null;
  const [topics, setTopics] = useState([
    { id: 1, title: 'html', body: 'html is ...' }, //객체 리터럴
    { id: 2, title: 'css', body: 'css is ...' },
    { id: 3, title: 'javaScript', body: 'javaScript is ...' },
  ]);

  if (mode === 'WELCOME') {
    content = <Article title="Welcome" body="hello, web..!!"></Article>;
  } else if (mode === 'READ') {
    let title = null;
    let body = null;

    for (let i = 0; i < topics.length; i++) {
      if (topics[i].id === id) {
        title = topics[i].title;
        body = topics[i].body;
      }
    }
    content = <Article title={title} body={body}></Article>;
    contextContorl = (
      <>
      <li>
        <a
          href={'/update/' + id}
          onClick={(event) => {
            event.preventDefault();
            setMode('UPDATE');
          }}
        >
          UPDATE
        </a>
      </li>
  <li>
    <input type = "button" value = "DELETE" onClick={() =>{
      const newTopics = [];
      for (let i = 0 ; i < topics.length; i++){
        if(topics[i].id !== id){
          newTopics.push(topics[i]);
        }
      }
      setTopics(newTopics);
      setMode('WELCOME');


     }}></input>
      </li>
</>
    );
  } else if (mode === 'CREATE') {
    content = (
      <Create
        onCreate={(_title, _body) => {
          const newTopic = { id: nextId, title: _title, body: _body };
          const newTopics = [...topics]; //배열이나 객체는 복제본을 setValue해야 다른 컴포넌트로 인식해서 다시 렌더링 함.
          newTopics.push(newTopic);
          setTopics(newTopics);
          setMode('READ');
          setId(nextId);
          setNextId(nextId + 1);
        }}
      ></Create>
    );
  } else if (mode === 'UPDATE') {
    let title = null;
    let body = null;

    for (let i = 0; i < topics.length; i++) {
      if (topics[i].id === id) {
        title = topics[i].title;
        body = topics[i].body;
      }
    }

    content = (
      <Update
        title={title}
        body={body}
        onUpdate={(_title, _body) => {
    
          const updatedTopic = {id : id, title : _title, body : _body}
        
          const newTopics =[...topics];
          for (let i = 0 ; i < newTopics.length ; i++){
                  
            if(newTopics[i].id === id){
              newTopics[i] = updatedTopic;
              break;
            }
          }
          setTopics(newTopics);
          setMode('READ')
        }}
      ></Update>
    );
  }

  return (
    <div>
      <Header
        title="WEB.."
        onChangeMode={() => {
          alert('Header');
          setMode('WELCOME');
          console.log('ddd');
        }}
      ></Header>
      <Navigation
        topics={topics}
        onChangeMode={(_id) => {
          setId(_id);
          setMode('READ');
        }}
      ></Navigation>
      {content}
      <ul>
        <li>
          <a
            href="/crate"
            onClick={(event) => {
              event.preventDefault();
              setMode('CREATE');
            }}
          >
            Create
          </a>
        </li>
        {contextContorl}
      </ul>
    </div>
  );
}

export default App;
