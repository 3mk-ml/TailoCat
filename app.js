(() => {
  'use strict';
  const config = window.TAILOCAT_SHOWCASE || {};
  if (typeof config.youtubeId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(config.youtubeId)) {
    const media = document.getElementById('demo-media');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${config.youtubeId}`;
    iframe.title = 'عرض مشروع TailoCat — Abdullah Mofadl';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    media.replaceChildren(iframe);
    media.classList.add('has-video');
    const copy = document.getElementById('video-copy');
    copy.replaceChildren();
    const label = document.createElement('p');
    label.className = 'label';
    label.textContent = 'فيديو المشروع';
    const title = document.createElement('h3');
    title.textContent = 'شاهد مشروع TailoCat بالكامل';
    copy.append(label, title);
  }
  if (typeof config.repositoryUrl === 'string' && /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(config.repositoryUrl)) {
    const link = document.getElementById('repository-link');
    link.href = config.repositoryUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    document.getElementById('repository-row').hidden = false;
  }
})();
