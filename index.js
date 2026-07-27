const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]


for (let i=0;i<posts.length;i++){
    let post = posts[i];
let postHTML = `
    <section class="post">
        <div class="user-info">
            <img src="${post.avatar}" alt ="profile-pic" class="profile-pic">
            <div class="user-text">
                <h1>${post.name}</h1>
                <p>${post.location}</p>
            </div>
            </div>
        <div class="post-content">
            <img src="${post.post}" alt="image ${post.name} art" class="post-image">
                <div class="post-actions">
                    <img src="images/icon-heart.png" alt="heart-icon-like" class="icon">
                    <img src="images/icon-comment.png" alt="comment icon" class="icon">
                    <img src="images/icon-dm.png" alt="direct icont" class="icon">
                    </div>
                    <div class="post-info">
                        <p class="likes">${post.likes} likes</p>
                        <p><span class="username">${post.username}</span> ${post.comment}</p>
                    </div>
        </div>
    </section>`;
    
    document.getElementById('feed').innerHTML += postHTML;

}