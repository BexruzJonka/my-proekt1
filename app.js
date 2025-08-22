const videoCardContainer = document.querySelector('.video-container');

let api_key = "your api key";
let video_http = "https://www.googleapis.com/youtube/v3/videos?";
let channel_http = "https://www.googleapis.com/youtube/v3/channels?";

fetch(video_http + new URLSearchParams({
    key: api_key,
    part: 'snippet',
    chart: 'mostPopular',
    maxResults: 50,
    regionCode: 'IN'
}))
.then(res => res.json())
.then(data => {
    data.items.forEach(item => {
        getChannelIcon(item);
    })
})
.catch(err => console.log(err));

const getChannelIcon = (video_data) => {
    fetch(channel_http + new URLSearchParams({
        key: api_key,
        part: 'snippet',
        id: video_data.snippet.channelId
    }))
    .then(res => res.json())
    .then(data => {
        video_data.channelThumbnail = data.items[0].snippet.thumbnails.default.url;
        makeVideoCard(video_data);
    })
}

const makeVideoCard = (data) => {
    videoCardContainer.innerHTML += `
    <div class="video" onclick="location.href = 'https://youtube.com/watch?v=${data.id}'">
        <img src="${data.snippet.thumbnails.high.url}" class="thumbnail" alt="">
        <div class="content">
            <img src="${data.channelThumbnail}" class="channel-icon" alt="">
            <div class="info">
                <h4 class="title">${data.snippet.title}</h4>
                <p class="channel-name">${data.snippet.channelTitle}</p>
            </div>
        </div>
    </div>
    `;
}

// search bar

const searchInput = document.querySelector('.search-bar');
const searchBtn = document.querySelector('.search-btn');
let searchLink = "https://www.youtube.com/results?search_query=";

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        let query = searchInput.value.trim();
        if (query.length > 0) {
            window.location.href = "index2.html?search=" + encodeURIComponent(query);
        }
    });

    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            searchBtn.click();
        }
    });
}

const videos = document.querySelectorAll('.video');
if (videos.length > 0) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');

    if (searchQuery) {
        let found = false;
        videos.forEach(video => {
            let title = video.querySelector('.title').innerText.toLowerCase();
            if (title.includes(searchQuery.toLowerCase())) {
                video.style.display = "block";
                found = true;
            } else {
                video.style.display = "none";
            }
        });

        if (!found) {
            document.querySelector('.video-container').innerHTML =
                "<p style='color:red;  font-size:20px;'>Video topilmadi ❌</p>";
        }
    }
}
