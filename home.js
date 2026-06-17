const canvas = document.getElementById("chartCanvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    let points = [];

    function generatePoint(x) {
      return {
        x: x,
        y: canvas.height / 2 + (Math.random() * 100 - 50)
      };
    }

    for (let i = 0; i < 100; i++) {
      points.push(generatePoint(i * 10));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2;
      ctx.stroke();

      points.shift();
      let lastX = points[points.length - 1].x;
      points.push(generatePoint(lastX + 10));
      requestAnimationFrame(draw);
    }

    draw();

    // SCROLL FADE-IN for cards
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('#product .card').forEach(card => {
      observer.observe(card);
    });



    // testimonial section 


   // ==================================
// SAT TESTIMONIALS — auto-scroll + drag
// ==================================

document.addEventListener('DOMContentLoaded', function(){

    // ---- shared video lightbox (one for the whole section) ----
    var lightbox, lightboxInner;

    function ensureLightbox(){
        if (lightbox) return;
        lightbox = document.createElement('div');
        lightbox.className = 'sat-lightbox';
        lightbox.innerHTML = '<div class="sat-lightbox-inner"><button class="sat-lightbox-close" aria-label="Close video">&times;</button></div>';
        document.body.appendChild(lightbox);
        lightboxInner = lightbox.querySelector('.sat-lightbox-inner');
        lightbox.querySelector('.sat-lightbox-close').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e){
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', function(e){
            if (e.key === 'Escape') closeLightbox();
        });
    }

    function openLightbox(videoId){
        ensureLightbox();
        var iframe = document.createElement('iframe');
        iframe.src = 'https://player.vimeo.com/video/' + videoId + '?autoplay=1';
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;
        lightboxInner.appendChild(iframe);
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox(){
        if (!lightbox) return;
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        var iframe = lightboxInner.querySelector('iframe');
        if (iframe) iframe.remove(); // removing it actually stops playback
    }

    var marquees = document.querySelectorAll('.sat-marquee');

    marquees.forEach(function(marquee){

        var track = marquee.querySelector('.sat-track');
        var dir   = track.dataset.direction === 'right' ? 1 : -1; // matches old scrollLeft / scrollRight rows
        var SPEED = 0.6; // px per frame for the auto-scroll, tweak to taste

        // Duplicate the row once so it can loop seamlessly, then duplicate again
        // so there's always enough width to drag through in either direction.
        track.innerHTML = track.innerHTML + track.innerHTML;

        var setWidth = 0;          // width of ONE copy of the cards
        var pos = 0;                // current translateX value
        var isDown = false;
        var startX = 0;
        var startPos = 0;
        var moved = 0;
        var isHovering = false;

        function measure(){
            setWidth = track.scrollWidth / 2;
        }
        measure();
        window.addEventListener('resize', measure);

        function wrap(){
            // keep pos inside one set-width's range so the loop never runs out of cards
            if (pos <= -setWidth) pos += setWidth;
            if (pos > 0) pos -= setWidth;
        }

        function render(){
            track.style.transform = 'translateX(' + pos + 'px)';
        }

        function tick(){
            if (!isDown && !isHovering){
                pos += SPEED * dir;
                wrap();
                render();
            }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);

        marquee.addEventListener('mouseenter', function(){ isHovering = true; });
        marquee.addEventListener('mouseleave', function(){ isHovering = false; });

        function pointerX(e){
            return e.touches ? e.touches[0].clientX : e.clientX;
        }

        function down(e){
            isDown = true;
            moved = 0;
            startX = pointerX(e);
            startPos = pos;
            track.classList.add('dragging');
        }

        function move(e){
            if (!isDown) return;
            var x = pointerX(e);
            var delta = x - startX;
            moved = Math.abs(delta);
            pos = startPos + delta;
            wrap();
            render();
        }

        function up(){
            if (!isDown) return;
            isDown = false;
            track.classList.remove('dragging');
        }

        track.addEventListener('pointerdown', down);
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);

        // Belt-and-suspenders for older touch browsers without full Pointer Events support
        track.addEventListener('touchstart', down, {passive:true});
        track.addEventListener('touchmove', move, {passive:true});
        track.addEventListener('touchend', up);

        // If the drag moved more than a few pixels, treat it as a drag, not a click,
        // so dragging across a card never accidentally opens its video link.
        // Otherwise, if the card has a data-vimeo-id, open it in the lightbox
        // instead of letting the browser navigate to the raw player URL.
        track.addEventListener('click', function(e){
            if (moved > 6){
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            var card = e.target.closest('.sat-video-card');
            if (card && card.dataset.vimeoId){
                e.preventDefault();
                openLightbox(card.dataset.vimeoId);
            }
        }, true);

    });

});


// Google review


const track = document.querySelector('.reviews-track');

document.querySelector('.next').onclick = () => {
    track.scrollBy({
        left: 360,
        behavior: 'smooth'
    });
};

document.querySelector('.prev').onclick = () => {
    track.scrollBy({
        left: -360,
        behavior: 'smooth'
    });
};
