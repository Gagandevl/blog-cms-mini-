let posts = JSON.parse(localStorage.getItem("posts")) || [];

function renderPosts(){
    const container = document.getElementById("postsContainer");
    container.innerHTML = "";

    posts.forEach((post,index)=>{
        const div = document.createElement("div");
        div.className = "post-card";
        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="deletePost(${index})">Delete</button>
        `;
        container.appendChild(div);
    });
}

function addPost(){
    const title = document.getElementById("titleInput").value.trim();
    const content = document.getElementById("contentInput").value.trim();
    if(!title || !content){
        alert("Please fill both fields!");
        return;
    }

    posts.push({title, content});
    localStorage.setItem("posts", JSON.stringify(posts));
    document.getElementById("titleInput").value = "";
    document.getElementById("contentInput").value = "";
    renderPosts();
}

function deletePost(index){
    if(confirm("Are you sure to delete this post?")){
        posts.splice(index,1);
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts();
    }
}

// Initial render
renderPosts();
