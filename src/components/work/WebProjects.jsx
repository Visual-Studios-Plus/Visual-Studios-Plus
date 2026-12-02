import { Fragment, useLayoutEffect, useRef } from 'react';
import { gsap, reduced, canHover } from '../../lib/motion.js';

/*
 * Sites the studio has designed and built. Screenshots are captured from the
 * live sites at desktop and 402 x 874 CSS-pixel mobile viewports. Text in
 * **double stars** is picked out in highlight yellow; figures come from each live site.
 */
// Keep projects in display order; add new projects at the top.
const PROJECTS = [
	{
		id: 'swarna', name: 'Swarna & Sons', kind: 'Heritage e-commerce website', place: 'Kandy & Colombo, Sri Lanka',
		url: 'https://swarnaandsons.vercel.app/', logo: { bg: '#11100f', fit: 'wide' },
		media: { desktop: '/assets/web/swarna-desk.png', mobile: '/assets/web/swarna-mob.png', logo: '/assets/web/logo-swarna.svg', desktopAspectRatio: '1357 / 643' },
		metric: [ '70+', 'Years of Sri Lankan craftsmanship' ],
		text: 'A considered digital home for a Sri Lankan heritage house: **five collections** spanning sacred objects, ceremony, awards, tableware and home, with **Kandy and Colombo showrooms** and online consultations.',
		stats: [ [ '70+', 'years of heritage craftsmanship' ], [ '5', 'product collections' ], [ '2', 'showrooms in Kandy & Colombo' ], [ 'Worldwide', 'shipping & consultation' ] ],
		tags: [ 'Silver & brass', 'Sacred objects', 'Homeware', 'Online consultations' ]
	},
	{
		id: 'tizam', name: 'Tizam', kind: 'Fine jewellery website', place: 'Colombo, Sri Lanka',
		url: 'https://tizam.vercel.app/', logo: { bg: '#342d28', fit: 'wide' },
		media: { desktop: '/assets/web/tizam-desk.png', mobile: '/assets/web/tizam-mob.png', logo: '/assets/web/logo-tizam.png', desktopAspectRatio: '1357 / 643' },
		metric: [ '43', 'Pieces in the lookbook' ],
		text: 'A fine-jewellery showcase for Gem Paradise: **43 lookbook pieces**, Ceylon sapphires and natural diamonds, **18-karat gold** craftsmanship, and bespoke commissions from its Colombo atelier.',
		stats: [ [ '43', 'lookbook pieces' ], [ '3', 'generations of craft' ], [ '18K', 'gold atelier craft' ], [ 'Colombo', 'atelier' ] ],
		tags: [ 'Ceylon sapphires', 'Fine jewellery', 'Bespoke commissions', 'Lookbook' ]
	},
	{
		id: 'frontpage', name: 'FRONT PAGE', kind: 'Digital news platform', place: 'Malé, Maldives',
		url: 'https://front-page-male.vercel.app/home', logo: { bg: '#101113', fit: 'wide' },
		media: { desktop: '/assets/web/frontpage-desk.png', mobile: '/assets/web/frontpage-mob.png', logo: '/assets/web/logo-frontpage.png', desktopAspectRatio: '1357 / 643' },
		metric: [ 'Malé', 'Independent digital journalism' ],
		text: 'An independent news platform from Malé, bringing **Maldives and world coverage** together with a **day-and-night reading theme**, live coverage, audio briefings and a daily newsletter.',
		stats: [ [ 'Malé', 'editorial base' ], [ 'Live', 'newsroom coverage' ], [ 'Audio', 'briefings & dispatches' ], [ 'Day / night', 'reading themes' ] ],
		tags: [ 'Digital journalism', 'Maldives & world', 'Live coverage', 'Audio briefings' ]
	},
	{
		id: 'sobako', name: 'Sobako', kind: 'E-commerce website', place: 'Sri Lanka',
		url: 'https://sobako-one.vercel.app/', logo: { bg: '#fefbf4', fit: 'wide' },
		media: { desktop: '/assets/web/sobako-desk.png', mobile: '/assets/web/sobako-mob.png', logo: '/assets/web/logo-sobako.png' },
		metric: [ '11', 'Featured pantry products' ],
		text: 'A warm online pantry for traditional Sri Lankan staples, with **heritage rice, herbal porridge and stone-milled flour**, an island-wide delivery journey and an **11-item featured range**.',
		stats: [ [ '11', 'featured products' ], [ '4', 'pantry categories' ], [ '64', 'Kalu Heenati reviews' ], [ 'Islandwide', 'delivery' ] ],
		tags: [ 'Online shop', 'Traditional rice', 'Herbal porridge', 'Islandwide delivery' ]
	},
	{
		id: 'zoomx', name: 'ZOOM X', kind: 'E-commerce & product catalogue', place: 'Sri Lanka',
		url: 'https://zoom-x-six.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		media: { desktop: '/assets/web/zoomx-desk-refresh.png', mobile: '/assets/web/zoomx-mob.png', logo: '/assets/web/logo-zoomx.png' },
		metric: [ '10', 'Home-care products' ],
		text: 'A product storefront for Sri Lanka’s home-care range: **ten cleaning and personal-care products**, six shopping categories and dedicated **bulk enquiries** for business customers.',
		stats: [ [ '10', 'products in the range' ], [ '6', 'shop categories' ], [ '3', 'bulk sizes · 5L, 10L & 20L' ], [ 'Soon', 'online ordering' ] ],
		tags: [ 'Product catalogue', 'Home care', 'Bulk enquiries', 'Online ordering' ]
	},
	{
		id: 'cargoworld', name: 'Cargo World Wide', kind: 'Freight & logistics website', place: 'Colombo to the United States',
		url: 'https://cargoworld-nine.vercel.app/', logo: { bg: '#101113', fit: 'wide' },
		media: { desktop: '/assets/web/cargoworld-desk.png', mobile: '/assets/web/cargoworld-mob.png', logo: '/assets/web/logo-cargoworld.webp', desktopAspectRatio: '1357 / 643' },
		metric: [ '4', 'US warehouse locations' ],
		text: 'A door-to-door freight experience connecting Colombo with the United States: **four US warehouses**, weekly ocean sailings and a company-owned fleet for the final mile, with air, ocean and specialist freight services.',
		stats: [ [ '2008', 'forwarding since' ], [ '4', 'US warehouse locations' ], [ 'Weekly', 'Colombo ocean sailings' ], [ '26–36 days', 'Colombo-to-US transit' ] ],
		tags: [ 'Ocean & air freight', 'Warehousing', 'Customs brokerage', 'Door-to-door delivery' ]
	},
	{
		id: 'richlife', name: 'Rich Life', kind: 'Seasonal cheese-box storefront', place: 'Sri Lanka',
		url: 'https://richlife-self.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		media: { desktop: '/assets/web/richlife-desk.png', mobile: '/assets/web/richlife-mob.png', logo: '/assets/web/logo-richlife.svg', desktopAspectRatio: '1354 / 642' },
		metric: [ '3', 'Items per cheese box' ],
		text: 'A festive product experience built around a **customisable cheese box**, **twelve serving ideas** and one-tap **WhatsApp ordering** for gifts and holiday gatherings.',
		stats: [ [ '3', 'items per box' ], [ '12', 'ways to enjoy cheese' ], [ '3 decades', 'of dairy-making' ], [ 'Rs 2,270', 'displayed box total' ] ],
		tags: [ 'Gift boxes', 'Cheese selection', 'Recipe ideas', 'WhatsApp ordering' ]
	},
	{
		id: 'utc', name: 'UTC Advertising & Events', kind: 'Advertising & events website', place: 'Doha, Qatar',
		url: 'https://utc-qatar.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		media: { desktop: '/assets/web/utc-desk.png', mobile: '/assets/web/utc-mob.png', logo: '/assets/web/logo-utc.png', desktopAspectRatio: '1357 / 643' },
		metric: [ '8', 'Services under one roof' ],
		text: 'An end-to-end presence for a Qatar-based advertising and events team: **eight services** across signage, print, space branding, events and fit-outs, a portfolio of real-world projects, and a **concept-to-installation** quote journey.',
		stats: [ [ '8', 'services' ], [ '4', 'featured projects' ], [ '3', 'delivery stages' ], [ 'Qatar', 'service area' ] ],
		tags: [ 'Signage & wayfinding', 'Space branding', 'Print & events', 'Fit-outs' ]
	},
	{
		id: 'maldives', name: 'Visiting Maldives', kind: 'Travel guide website', place: 'Maldives',
		url: 'https://visiting-maldives-rqaf.vercel.app/', logo: { bg: '#14121a', fit: 'wide' },
		metric: [ '1,192', 'Coral islands across the guide' ],
		text: 'An independent, island-by-island guide to the Maldives: **four themes** from marine life to heritage, most-read guides with **season and atoll on every card**, a **bilingual English / Dhivehi** interface and a plan-your-trip hub.',
		stats: [ [ '1,192', 'coral islands' ], [ '26', 'natural atolls' ], [ '4', 'ways to explore' ], [ '99%', 'ocean' ] ],
		tags: [ 'Travel guides', 'Atolls & islands', 'Trip planner', 'Saved guides' ]
	},
	{
		id: 'highrise', name: 'Highrise International', kind: 'Events & MICE website', place: 'Malé & Colombo',
		url: 'https://highrise-international.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		metric: [ '250+', 'Major productions showcased' ],
		text: 'A corporate home for one of South Asia’s event houses: **seven flagship properties** from the South Asian Travel Awards to the Maldives Living Expo, a **landmark-productions portfolio** and an inquiry flow for new events.',
		stats: [ [ '18+', 'years of industry leadership' ], [ '250+', 'major productions' ], [ '45+', 'exhibition editions' ], [ '8', 'international capitals' ] ],
		tags: [ 'Portfolio', 'Flagship profiles', 'Event inquiries', 'Leadership' ]
	},
	{
		id: 'medium', name: 'MEDIUM Events', kind: 'Events & agency website', place: 'Malé, Maldives',
		url: 'https://medium-event-web.vercel.app/', logo: { bg: '#13229f', fit: 'wide' },
		metric: [ '200', 'Facebook responses · CIF 2025' ],
		text: 'Built to sell sponsorship: **four industry forums** across construction, marine, aviation and Build Expo, event histories, **sponsors like Ooredoo and SITA**, and a direct **Become a sponsor** route.',
		stats: [ [ '9', 'events hosted' ], [ '4', 'event series' ], [ '200', 'Facebook responses, CIF 2025' ], [ '60+', 'years combined experience' ] ],
		tags: [ 'Event series', 'Sponsorship', 'News', 'Partners' ]
	},
	{
		id: 'chibs', name: 'Chibs & Co.', kind: 'E-commerce website', place: 'Handmade gifts',
		url: 'https://chibsandco.vercel.app/', logo: { bg: '#2a1f6b', fit: 'fill' },
		media: { desktop: '/assets/web/chibs-desk.png', mobile: '/assets/web/chibs-mob.png', desktopAspectRatio: '1357 / 643' },
		metric: [ '6', 'Gift collections' ],
		text: 'A warm storefront for hand-painted wooden dolls: **six collections** from weddings to pets, a **custom-order flow** and **WhatsApp enquiries** for every bespoke Chibi.',
		stats: [ [ '6', 'collections' ], [ '100%', 'hand-painted' ], [ '1 : 1', 'custom orders' ], [ 'WhatsApp', 'instant enquiries' ] ],
		tags: [ 'Collections', 'Customisation', 'Gallery', 'How it works' ]
	},
	{
		id: 'neomed', name: 'Neomed International', kind: 'Product catalogue website', place: 'Sri Lanka',
		url: 'https://neomed-international.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		metric: [ '25+', 'Years of excellence' ],
		text: 'A trustworthy catalogue for a health, personal, home and pet care company: **five core categories**, quality credentials up front (**GMP, ISO & SLS**) and real customer testimonials.',
		stats: [ [ '25+', 'years of excellence' ], [ '5', 'core product categories' ], [ 'GMP · ISO', 'certified products' ], [ 'Islandwide', 'distribution' ] ],
		tags: [ 'Product ranges', 'Exports', 'Testimonials', 'Careers' ]
	},
	{
		id: 'carbon', name: 'Carbon Activated Corp Lanka', kind: 'Industrial product catalogue', place: 'Sri Lanka',
		url: 'https://carbon-activated-lanka.vercel.app/', logo: { bg: '#ffffff', fit: 'wide' },
		media: { desktop: '/assets/web/carbon-desk.png', mobile: '/assets/web/carbon-mob.png', logo: '/assets/web/logo-carbon.png' },
		metric: [ '5', 'Featured carbon grades' ],
		text: 'A clear procurement journey for Sri Lankan activated carbon: **five featured product grades**, applications across **water, food, air and precious-metal recovery**, and direct quote, grade and document requests.',
		stats: [ [ '5', 'featured grades' ], [ '5', 'application areas' ], [ '8', 'standards listed' ], [ '3', 'buyer pathways' ] ],
		tags: [ 'Product catalogue', 'Applications', 'Grade finder', 'Quote requests' ]
	},
	{
		id: 'bigman', name: 'Big Man & Co', kind: 'Restaurant website', place: 'Malé, Maldives',
		url: 'https://bigman-demo.vercel.app/', logo: { bg: '#0b0b0b', fit: 'mark' },
		metric: [ '16', 'Menu sections online' ],
		text: 'An appetite-first site for a grilled-burger house on Chaandhanee Magu, with **online ordering**, **two full menus** for dine-in and Hulhumalé delivery, and a gallery of the restaurant’s own food photography.',
		stats: [ [ '16', 'menu sections with prices' ], [ '6', 'burger styles to build' ], [ '2', 'menus: dine-in & delivery' ], [ '2017', 'serving Malé since' ] ],
		tags: [ 'Online ordering', 'Menu & pricing', 'PDF menus', 'Food gallery' ]
	}
];

/* "a **b** c" → text with <mark> around b. */
function Marked( { text } ) {
	return text.split( /\*\*(.+?)\*\*/ ).map( ( part, i ) => ( i % 2 ? <mark key={ i } className="webProj_hi">{ part }</mark> : <Fragment key={ i }>{ part }</Fragment> ) );
}

/* Counts the leading number of a figure ("250+", "2017") up from zero; other figures are left as written. */
function countUp( el ) {
	const m = el.textContent.match( /^(\d+)(.*)$/ );
	if ( ! m ) {
		return null;
	}
	const end = +m[ 1 ];
	const o = { v: end > 1900 ? end - 30 : 0 };
	return gsap.to( o, { v: end, duration: 1.6, ease: 'expo.out', onUpdate: () => ( el.textContent = Math.round( o.v ) + m[ 2 ] ), onComplete: () => ( el.textContent = m[ 0 ] ) } );
}

export default function WebProjects( { eyebrow = '(03) Selected web projects' } ) {
	const root = useRef( null );

	useLayoutEffect( () => {
		if ( reduced ) {
			return undefined;
		}
		const ctx = gsap.context( () => {
			gsap.utils.toArray( '.webProj' ).forEach( ( row ) => {
				// The same entrance as the home project cards (CaseList): each column glides in from its
				// own side with a slight tilt, the brand logo pops onto its tile, the headline figure rises in.
				const fromRight = row.classList.contains( 'webProj--flip' );
				const side = ( d ) => ( fromRight ? d : -d );
				gsap.timeline( { scrollTrigger: { trigger: row, start: 'top 88%', once: true } } )
					.fromTo( row.querySelector( '.webProj_media' ), { x: side( 140 ), rotate: side( 2.5 ), opacity: 0 }, { x: 0, rotate: 0, opacity: 1, duration: 1.3, ease: 'expo.out' }, 0 )
					.fromTo( row.querySelector( '.webProj_body' ), { x: side( -140 ), rotate: side( -2.5 ), opacity: 0 }, { x: 0, rotate: 0, opacity: 1, duration: 1.3, ease: 'expo.out' }, 0 )
					.fromTo( row.querySelector( '.webProj_phone' ), { scale: 0.6, rotate: side( 12 ), opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.8)' }, 0.45 )
					.fromTo( row.querySelector( '.webProj_logo img' ), { scale: 0, rotate: -18 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2.2)' }, 0.45 )
					.fromTo( row.querySelector( '.webProj_metric' ), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' }, 0.6 )
					.add( () => row.querySelectorAll( '[data-count]' ).forEach( countUp ), 0.6 );
				// Then the phone drifts against the scroll (pointer devices only; on phones it would scrub every frame).
				canHover && gsap.to( row.querySelector( '.webProj_phoneWrap' ), { yPercent: -14, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 1 } } );
			} );
		}, root );
		return () => ctx.revert();
	}, [] );

	// Desktop: the browser window leans toward the cursor.
	const tilt = ( e ) => {
		if ( ! canHover || reduced ) {
			return;
		}
		const r = e.currentTarget.getBoundingClientRect();
		gsap.to( e.currentTarget.querySelector( '.webProj_browser' ), {
			rotateY: ( ( e.clientX - r.left ) / r.width - 0.5 ) * 8,
			rotateX: -( ( e.clientY - r.top ) / r.height - 0.5 ) * 6,
			duration: 0.8, ease: 'power3.out'
		} );
	};
	const untilt = ( e ) => gsap.to( e.currentTarget.querySelector( '.webProj_browser' ), { rotateX: 0, rotateY: 0, duration: 1, ease: 'expo.out' } );

	return (
		<section className="webProjSection" aria-labelledby="webProjTitle" ref={ root }>
			<div className="svcPage_inner">
				<div className="webProj_head">
					<div>
						<p className="eyebrow">{ eyebrow }</p>
						<h2 className="sectionTitle" id="webProjTitle">Sites we have built.</h2>
					</div>
					<p className="lede">{ PROJECTS.length } live websites, designed and developed in-house. Every figure below comes from the client’s own site.</p>
				</div>
				<ol className="webProj_list">
					{ PROJECTS.map( ( p, i ) => (
						<li className={ `webProj${ i % 2 ? ' webProj--flip' : '' }` } key={ p.id }>
							<div className="webProj_media" onMouseMove={ tilt } onMouseLeave={ untilt }>
								<a className="webProj_browser" href={ p.url } target="_blank" rel="noopener noreferrer" aria-label={ `Open the ${ p.name } website` }>
									<span className="webProj_shot" style={ p.media?.desktopAspectRatio ? { aspectRatio: p.media.desktopAspectRatio } : undefined }><img src={ p.media?.desktop || `/assets/web/${ p.id }-desk.webp` } alt={ `${ p.name } website, home page on desktop` } loading="lazy" decoding="async" width="2400" height="1500" /></span>
								</a>
								<div className="webProj_phoneWrap" aria-hidden="true">
									<span className="webProj_phone"><span className="webProj_phone_screen"><img src={ p.media?.mobile || `/assets/web/${ p.id }-mob.webp` } alt="" loading="lazy" decoding="async" width="804" height="1748" /></span></span>
								</div>
							</div>
							<div className="webProj_body">
								<div className="webProj_brand">
									<span className={ `webProj_logo webProj_logo--${ p.logo.fit }` } style={ { background: p.logo.bg } }>
										<img src={ p.media?.logo || `/assets/web/logo-${ p.id }.webp` } alt={ `${ p.name } logo` } loading="lazy" />
									</span>
									<p className="webProj_metric"><strong data-count>{ p.metric[ 0 ] }</strong><span>{ p.metric[ 1 ] }</span></p>
								</div>
								<p className="webProj_kind"><span>{ String( i + 1 ).padStart( 2, '0' ) }</span>{ p.kind } · { p.place }</p>
								<h3 className="webProj_name">{ p.name }</h3>
								<p className="webProj_text"><Marked text={ p.text } /></p>
								<ul className="webProj_stats">
									{ p.stats.map( ( [ n, label ] ) => <li key={ label }><strong data-count>{ n }</strong><span>{ label }</span></li> ) }
								</ul>
								<ul className="webProj_tags">
									{ p.tags.map( ( t ) => <li key={ t }>{ t }</li> ) }
								</ul>
								<a className="btnLink webProj_link" href={ p.url } target="_blank" rel="noopener noreferrer">Visit the live site ↗</a>
							</div>
						</li>
					) ) }
				</ol>
			</div>
		</section>
	);
}
