const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);



const playMusic = $('.play-music');
const heading = $('.header .header_name');
const cd = $('.cd');
const audio = $('#audio');
const playBtn = $('.btn');
const progress = $('.progress');
const nextBtn = $('.next-item');
const backBtn = $('.back-item');
const randomBtn = $('.random-item');
const repeatBtn = $('.repeat-item');
const musicName = $('.music-name');
const optionMusic = $('.option-music i');
const listOption = $('.list-option');
const volumeWrapper = $('.volume-wrapper');
const volumeOpenIcon = $('.volume-open');
const volumeCloseIcon = $('.volume-close');
const volumeContainer = $('.volume-container');
const volumeSlider = $('.volume');
const upLoadSong = $('.upload_song')
const uploadModal = $('.upload-modal')
const uploadContent = $('.upload-content')
const songNameInput = $('.songNameInput')
const singleInput = $('.singleInput')
const songImageInput = $('#songImage')
const songFileInput = $('#songFile')
const cancelUpload = $('#cancelUpload')
const addBtn = $('#addSong');
const darkModeBtn = $('.dark-mode');
const lightModeBtn = $('.light-mode');
const inputSearch = $('.input-name');



const app = {
    currentIndex: 0,
    isPlaying: false,
    isRandom: false,
    isRepeat: false,
    loveSongs: [],
    showOnlyLoved: false,

    songs: [
        {
            name: 'Vườn mây vừa hay',
            single: 'Ân Ngờ, MYLINA',
            path: './assets/music/song_1.mp3',
            image: './assets/img/bai_1.jpg'
        },
        {
            name: 'Nấu ăn cho em',
            single: 'Đen',
            path: './assets/music/song_2.mp3',
            image: './assets/img/bai_2.jpg',
        },
        {
            name: 'Tokyo Cypher',
            single: 'Lil Wuyn, 16 Brt, 16 Typh',
            path: './assets/music/song_3.mp3',
            image: './assets/img/bai_3.jpg'
        },
        {
            name: 'Chịu cách mình nói thua',
            single: 'Ryhder, CoolKid, BAN',
            path: './assets/music/song_4.mp3',
            image: './assets/img/bai_4.jpg',
        },
        {
            name: 'Bạn đời (Feat. Gducky)',
            single: 'Karik',
            path: './assets/music/song_5.mp3',
            image: './assets/img/bai_5.jpg',
        },
         {
            name: 'Dân chơi sao phải khóc',
            single: 'Andree Right Hand, Ryhder, Wokeup',
            path: './assets/music/song_6.mp3',
            image: './assets/img/bai_6.jpg',
        },
        {
            name: 'Muốn anh đau',
            single: 'Winno, Hustlang Robber',
            path: './assets/music/song_7.mp3',
            image: './assets/img/bai_7.jpg',
        },
        {
            name: 'Crying Over You',
            single: 'JustaTee & Binz',
            path: './assets/music/song_8.mp3',
            image: './assets/img/bai_8.jpg',
        },
        {
            name: 'Ex`s Hate Me',
            single: 'B Ray, Masew, AMEE',
            path: './assets/music/song_9.mp3',
            image: './assets/img/bai_9.jpg',
        },
        {
            name: 'Nàng (Feat. Ogenus, Anh Tú, Đặng Thái Bình)',
            single: 'RAP VIỆT',
            path: './assets/music/song_10.mp3',
            image: './assets/img/bai_10.jpg'
        }
    ],
   
    render: function() {
        // Render list (filter nếu đang ở chế độ showOnlyLoved)
        const htmls = this.songs.map((song, index) => {
            if (this.showOnlyLoved && !this.loveSongs.includes(index)) return '';

            const isActive = index === this.currentIndex;
            const isLoved = this.loveSongs.includes(index);

            return `
            <div class="song ${isActive ? 'active' : ''}" data-index="${index}">
                <div class="song_img" style="background-image: url('${song.image}');"></div>
                <div class="song_body">
                    <h3 class="song_body--title">${song.name}</h3>
                    <span class="song_body--single">${song.single}</span>
                </div>
                <div class="song_btn">
                    <i class="btn-like ${isLoved ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    <i class="btn-delete fa-solid fa-trash"></i>
                </div>
            </div>
            `;
        });

        musicName.innerHTML = htmls.join('');
    },

    defineProperties: function() {
        Object.defineProperty(this, 'currentSong', {
            get: () => this.songs[this.currentIndex]
        });
    },

    handleEvents: function () {
        const _this = this;

        inputSearch.addEventListener('input', function () {
            const keyword = this.value.toLowerCase().trim()

            const songs = $$('.song')

            songs.forEach(song => {
            const title = song.querySelector('.song_body--title').textContent.toLowerCase();
            const single = song.querySelector('.song_body--single').textContent.toLowerCase();

            if (title.includes(keyword) || single.includes(keyword)) {
                song.style.display = 'flex'; // hoặc block tùy CSS
            } else {
                song.style.display = 'none';
            }
            });
        });

        window.addEventListener('load', function() {
            if (dashboard && musicName) {
            musicName.style.marginTop = dashboard.offsetHeight + 'px';
            }
        });

        darkModeBtn.onclick = function(e) {
            e.stopPropagation();
            document.body.classList.add('dark');
            darkModeBtn.style.display = 'none';
            lightModeBtn.style.display = 'flex';
        };

        lightModeBtn.onclick = function(e) {
            e.stopPropagation();
            document.body.classList.remove('dark');
            lightModeBtn.style.display = 'none';
            darkModeBtn.style.display = 'flex';
        };

        // SAVE cd initial width for scroll shrink
        const cdWidth = cd ? cd.offsetWidth : 0;

        // CD shrink on scroll
        document.onscroll = function () {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const newCdWidth = cdWidth - scrollTop;
            if (cd) {
                cd.style.width = newCdWidth > 0 ? newCdWidth + 'px' : 0;
                cd.style.opacity = newCdWidth > 0 ? (newCdWidth / cdWidth) : 0;
            }
        };

        // Option menu toggle
        if (optionMusic) {
            optionMusic.addEventListener('click', function(e) {
                e.stopPropagation();
                listOption.classList.toggle('open');
            });
        }

        // Love songs option item (first item)
        const loveOptionItem = listOption ? listOption.querySelector('.list-option__item') : null;
        if (loveOptionItem) {
            loveOptionItem.addEventListener('click', function(e) {
                e.stopPropagation();
                _this.showOnlyLoved = !_this.showOnlyLoved;

                if (_this.showOnlyLoved) {
                    // show All songs (Back) with separate elements for styling
                    loveOptionItem.innerHTML = `
                        <i class="fa-regular fa-heart"></i>
                        <span class="all-songs-text">All songs</span>
                    `;
                    loveOptionItem.classList.add('active');
                } else {
                    loveOptionItem.innerHTML = `
                        <i class="fa-regular fa-heart"></i>
                        <span>Love songs</span>
                    `;
                    loveOptionItem.classList.remove('active');
                }

                // close menu and re-render
                listOption.classList.remove('open');
                _this.render();
            });
        }

        // Volume toggle (click wrapper)
        volumeWrapper.addEventListener('click', function(e) {
            e.stopPropagation();
            volumeContainer.classList.toggle('open');
            if (volumeContainer.classList.contains('open')) {
            volumeContainer.style.display = 'block';
            } else {
                volumeContainer.style.display = 'none';
            }
        });

        // Ngăn không cho click vào volumeContainer bị tắt
        volumeContainer.addEventListener('click', function (e) {
            e.stopPropagation();
        });


        // Only hide option menu on outside click; DO NOT hide volume
        document.addEventListener('click', function () {
            listOption.classList.remove('open');
        });

        // Volume icon logic & slider
        let lastVolume = audio.volume || 1;
        function updateVolumeIcons() {
            const v = Number(audio.volume);
            if (v === 0) {
                volumeOpenIcon.style.display = 'none';
                volumeCloseIcon.style.display = 'inline-block';
            } else {
                volumeOpenIcon.style.display = 'inline-block';
                volumeCloseIcon.style.display = 'none';
            }
        }

        if (volumeSlider) volumeSlider.value = audio.volume || 1;

        volumeSlider.addEventListener('input', function(e) {
            const v = Number(e.target.value);
            audio.volume = v;
            if (v > 0) lastVolume = v;
            updateVolumeIcons();
        });

        volumeOpenIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            lastVolume = Number(audio.volume) || lastVolume || 1;
            audio.volume = 0;
            volumeSlider.value = 0;
            updateVolumeIcons();
        });

        volumeCloseIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            const restore = lastVolume || 1;
            audio.volume = restore;
            volumeSlider.value = restore;
            updateVolumeIcons();
        });
        updateVolumeIcons();

        let hideVolumeTimeout = null;

        function showVolume() {
            clearTimeout(hideVolumeTimeout);
            volumeContainer.classList.add('open');
        }

        function hideVolume() {
            hideVolumeTimeout = setTimeout(() => {
                volumeContainer.classList.remove('open');
            }, 1000); 
        }

        volumeWrapper.addEventListener('mouseenter', showVolume);
        volumeContainer.addEventListener('mouseenter', showVolume);

        volumeWrapper.addEventListener('mouseleave', hideVolume);
        volumeContainer.addEventListener('mouseleave', hideVolume);


        upLoadSong.onclick = function(e) {
            uploadModal.classList.add('open')
        }

        uploadContent.onclick = function(e) {
            e.stopPropagation();
        }

        cancelUpload.onclick = function(e) {
            e.stopPropagation();
            uploadModal.classList.remove('open')
        }

        addBtn.onclick = function () {
            const name = songNameInput.value.trim();
            const single = singleInput.value.trim();
            const image = songImageInput.files[0];
            const file = songFileInput.files[0];

            if (!name || !single || !image || !file) {
                alert("Please fill in all fields");
                return;
            }

            // Tạo object bài hát mới
            const newSong = {
                name: name,
                single: single,
                image: URL.createObjectURL(image),
                path: URL.createObjectURL(file)
            };

            app.songs.push(newSong);

            // Render lại list bài hát
            app.render();

            // Reset form + đóng modal
            songNameInput.value = '';
            singleInput.value = '';
            songImageInput.value = '';
            songFileInput.value = '';
            uploadModal.classList.remove('open');
        };


        


        // Play / Pause button (wrapper .btn)
        playBtn.onclick = function (e) {
            e.stopPropagation();
            if (_this.isPlaying) {
                audio.pause();
            } else {
                audio.play();
            }
        }

       
        audio.onplay = function () {
            _this.isPlaying = true;
            playMusic.classList.add('playing');   
            if (cd) cd.classList.add('playing');  
        };

        audio.onpause = function () {
            _this.isPlaying = false;
            playMusic.classList.remove('playing');
            if (cd) cd.classList.remove('playing');
        };

        // Next
        nextBtn.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.nextSong();
            }
            audio.play();
            _this.render();
            _this.scrollToActiveSong();
        };

        // Back
        backBtn.onclick = function () {
            if (_this.isRandom) {
                _this.randomSong();
            } else {
                _this.backSong();
            }
            audio.play();
            _this.render();
            _this.scrollToActiveSong();
        };

        // Random toggle
        randomBtn.onclick = function () {
            _this.isRandom = !_this.isRandom;
            randomBtn.classList.toggle('active', _this.isRandom);
        };

        // Repeat toggle
        repeatBtn.onclick = function () {
            _this.isRepeat = !_this.isRepeat;
            repeatBtn.classList.toggle('active', _this.isRepeat);
        };

        // Delegated click handling on song list (play/select, like, delete)
        musicName.addEventListener('click', function (e) {
            const likeIcon = e.target.closest('.btn-like');
            const deleteIcon = e.target.closest('.btn-delete');
            const songNode = e.target.closest('.song');
            if (!songNode) return;
            const index = Number(songNode.dataset.index);
            
            // Like / Unlike
            if (likeIcon) {
                if (_this.loveSongs.includes(index)) {
                    _this.loveSongs = _this.loveSongs.filter(i => i !== index);
                } else {
                    _this.loveSongs.push(index);
                }
                // If currently filtered and unliked, render will drop it
                _this.render();
                return;
            }

            // Delete song
                    
            if (deleteIcon) {
                const isConfirm = confirm("Bạn có chắc chắn muốn xóa bài hát này không?");
                if (!isConfirm) return; 
                _this.songs.splice(index, 1);

                // update loveSongs indices
                const newLove = [];
                _this.loveSongs.forEach(i => {
                    if (i === index) {
                        // removed
                    } else if (i > index) {
                        newLove.push(i - 1);
                    } else {
                        newLove.push(i);
                    }
                });
                _this.loveSongs = newLove;

                // adjust currentIndex
                if (_this.currentIndex === index) {
                    _this.currentIndex = Math.min(index, _this.songs.length - 1);
                    if (_this.currentIndex < 0) _this.currentIndex = 0;
                    _this.loadCurrentSong();
                } else if (_this.currentIndex > index) {
                    _this.currentIndex--;
                    _this.loadCurrentSong();
                }

                _this.render();
                return;
            }


            // Select / play song
            if (index !== _this.currentIndex) {
                _this.currentIndex = index;
                _this.loadCurrentSong();
                _this.render();
                audio.play();
                _this.scrollToActiveSong();
            }
        })

        // When song ends
        audio.onended = function () {
            if (_this.isRepeat) {
                audio.play();
            } else {
                nextBtn.click();
            }
        }

        // Update progress as song plays
        audio.ontimeupdate = function () {
            if (audio.duration) {
                const percent = (audio.currentTime / audio.duration) * 100;
                progress.value = percent;
            }
        }

        // Seek
        progress.oninput = function (e) {
            if (!audio.duration) return;
            const seekTime = audio.duration / 100 * e.target.value;
            audio.currentTime = seekTime;
            if (!_this.isPlaying) {
                audio.play();
            }
        }
    },

    scrollToActiveSong() {
        setTimeout(() => {
            const activeSong = document.querySelector('.song.active');
            const dashboard = document.querySelector('.dashboard');
            if (activeSong && dashboard) {
                const dashboardHeight = dashboard.offsetHeight;
                const y = activeSong.getBoundingClientRect().top + window.scrollY - dashboardHeight - 20;
                window.scrollTo({
                    top: y,
                    behavior: 'smooth'
                });
            }
        }, 200);
    },


    loadCurrentSong: function() {
        if (this.songs.length === 0) {
            heading.textContent = 'No songs';
            audio.removeAttribute('src');
            if (cd) cd.src = '';
            return;
        }
        // ensure currentIndex valid
        if (this.currentIndex < 0) this.currentIndex = 0;
        if (this.currentIndex >= this.songs.length) this.currentIndex = this.songs.length - 1;

        heading.textContent = this.currentSong.name;
        if (cd) cd.src = this.currentSong.image;
        audio.src = this.currentSong.path;
        if (cd) {
            cd.style.width = '';
            cd.style.opacity = '';
        }

    },

    nextSong: function () {
        this.currentIndex++;
        if (this.currentIndex >= this.songs.length) this.currentIndex = 0;
        this.loadCurrentSong();
        this.render();
        this.scrollToActiveSong();
    },

    backSong: function () {
        this.currentIndex--;
        if (this.currentIndex < 0) this.currentIndex = this.songs.length - 1;
        this.loadCurrentSong();
        this.render();
        this.scrollToActiveSong();   // ✅ thêm
    },

    randomSong: function () {
        if (this.songs.length <= 1) return;
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.songs.length);
        } while (newIndex === this.currentIndex);
        this.currentIndex = newIndex;
        this.loadCurrentSong();
    },

    start: function() {
        this.defineProperties();
        this.render();
        this.loadCurrentSong();
        this.handleEvents();
    }
};

app.start();
