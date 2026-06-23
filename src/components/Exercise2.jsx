import React from "react";

function PostCard(props) {
  return (
    <div>
      <h2>Title: {props.title}</h2>
      <img src={props.src} alt={props.alt} />
      <p>Content: {props.content}</p>
      <p>Author: {props.author}</p>
    </div>
  );
}

function Exercise2() {
  const sharedContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vehicula sollicitudin elit. Sed justo leo, consequat ac tortor a, aliquet ultricies nisi. Vestibulum in volutpat lorem";

  return (
    <div>
      <PostCard
        title="My Lovely Dog"
        src="https://placedog.net/500"
        alt="My Lovely Dog"
        content={sharedContent}
        author="John"
      />
      <PostCard
        title="Hello Hoomannnn :D"
        src="https://placedog.net/500/300"
        alt="Hello Hoomannnn"
        content={sharedContent}
        author="James"
      />
    </div>
  );
}

export default Exercise2;