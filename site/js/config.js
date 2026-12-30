// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23395801516',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'quizplaya.com_reward',
        interstitial: 'quizplaya.com_inter',
        anchor: 'quizplaya.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'quizplaya.com_d1',
        bfg_quiz_home: 'quizplaya.com_d2',
        bfg_quiz_start: 'quizplaya.com_d2',
        bfg_result: 'quizplaya.com_d3',
        bfg_content: 'quizplaya.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
