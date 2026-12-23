/* Project flip cards: click / keyboard flips the tile like a placard.
   Clicks on the live-demo link are left alone so the link still opens. */
(function () {
	function init() {
		var cards = document.querySelectorAll('.flip-card');
		Array.prototype.forEach.call(cards, function (card) {
			card.addEventListener('click', function (e) {
				if (e.target.closest && e.target.closest('a')) return; // let the demo link work
				card.classList.toggle('flipped');
			});
			card.addEventListener('keydown', function (e) {
				if (e.target.closest && e.target.closest('a')) return;
				if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
					e.preventDefault();
					card.classList.toggle('flipped');
				}
			});
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();

/* ------------------------------------------------------------
   Per-article document title and description.

   The site is one page whose articles open by #hash, so there is
   no separate document to carry its own <title>. This swaps both
   on navigation and restores the defaults on the way out.

   Browser tab, history and bookmarks follow this. Link previews
   do NOT: scrapers read the served HTML without running scripts,
   so a shared #hash still shows the site-wide preview.
   ------------------------------------------------------------ */
(function () {
	var PAGES = {
		upyog: {
			title: 'UPYOG Quickstart \u00b7 Manya Jain',
			description: 'Running the grievance module of India\u2019s UPYOG urban governance platform on a local Kubernetes cluster with one command, with end-to-end tests on every push.'
		}
	};

	var descEl = document.querySelector('meta[name="description"]');
	var DEFAULT_TITLE = document.title;
	var DEFAULT_DESC = descEl ? descEl.getAttribute('content') : null;

	function apply() {
		var id = (window.location.hash || '').replace(/^#/, '');
		var page = Object.prototype.hasOwnProperty.call(PAGES, id) ? PAGES[id] : null;

		document.title = page ? page.title : DEFAULT_TITLE;

		if (descEl && DEFAULT_DESC !== null) {
			descEl.setAttribute('content', page ? page.description : DEFAULT_DESC);
		}
	}

	window.addEventListener('hashchange', apply);
	apply();
})();
