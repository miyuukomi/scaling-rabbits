/* ==========================================================================
   all night thinking of you — Bilingual Language Switcher (English & Burmese)
   Supported languages: 'en' | 'my'
   ========================================================================== */

const SUPPORTED_LANGS = ['en', 'my'];

const translations = {
    /* ── header.html & navigation ── */
    lang_trigger: {
        en: "•language•",
        my: "•ဘာသာစကား•"
    },
    lang_switch_title: {
        en: "♡ switch language",
        my: "♡ ဘာသာစကား ရွေးချယ်ပေးပါနော်"
    },
    sidebar_brand: {
        en: "happy shopping (˶◜ᵕ◝˶)",
        my: "happy shopping (˶◜ᵕ◝˶)"
    },
    nav_home: {
        en: "♡ homepage",
        my: "♡ ပင်မစာမျက်နှာ"
    },
    nav_order: {
        en: "♡ place order",
        my: "♡ အော်ဒါတင်ရန်"
    },
    nav_track: {
        en: "♡ track order",
        my: "♡ အော်ဒါခြေရာခံရန်"
    },
    nav_review: {
        en: "♡ leave review",
        my: "♡ အကြံပြုချက်ပေးရန်"
    },
    nav_about: {
        en: "♡ about us",
        my: "♡ ဆိုင်လေးအကြောင်း"
    },
    nav_shipping: {
        en: "♡ shipping costs",
        my: "♡ ပို့ဆောင်ခ တွက်ချက်ရန်"
    },
    nav_contactus: {
        en: "♡ contact us",
        my: "♡ ဆက်သွယ်ရန်"
    },
    nav_faq: {
        en: "♡ faq",
        my: "♡ မေးလေ့ရှိသော မေးခွန်းများ"
    },
    nav_myorders: {
        en: "orders",
        my: "မှာယူမှုများ"
    },
    log: {
        en: "changelog",
        my: "ပြင်ဆင်ချက်မှတ်တမ်း"
    },

    /* ── global footer & announcements ── */
    global_footer_info: {
        en: "happy shopping (˶◜ᵕ◝˶) • allnightthinkingofyou@gmail.com • yangon, myanmar",
        my: "happy shopping (˶◜ᵕ◝˶) • allnightthinkingofyou@gmail.com • ရန်ကုန်၊ မြန်မာနိုင်ငံ"
    },
    banner_cod: {
        en: "♡ cash on delivery is available for orders under ¥1000 &amp; half paid is available for orders under ¥2000!",
        my: "♡ ¥1000 အောက် အော်ဒါများအတွက် Cash on Delivery ရပါတယ်၊ ¥2000 အောက် အော်ဒါများအတွက် Half Payment လည်း ရပါတယ်ရှင့်!"
    },
    sfx_on: {
        en: "🔊 sfx: on",
        my: "🔊 အသံ: ဖွင့်ထားသည်"
    },
    sfx_off: {
        en: "🔇 sfx: off",
        my: "🔇 အသံ: ပိတ်ထားသည်"
    },

    /* ── page titles ── */
    page_title_home: {
        en: "♡ homepage",
        my: "♡ ပင်မစာမျက်နှာ"
    },
    page_title_order: {
        en: "♡ place order",
        my: "♡ အော်ဒါတင်ရန်"
    },
    page_title_faq: {
        en: "♡ faq",
        my: "♡ အမေးများသော မေးခွန်းများ"
    },
    page_title_tutorial: {
        en: "♡ tutorials",
        my: "♡ လမ်းညွှန်ဗီဒီယိုလေးတွေ"
    },
    page_title_track: {
        en: "♡ track order",
        my: "♡ အော်ဒါခြေရာခံရန်"
    },
    page_title_about: {
        en: "♡ about us",
        my: "♡ ဆိုင်လေးအကြောင်း"
    },
    page_title_contact: {
        en: "♡ contact us",
        my: "♡ ဆက်သွယ်ရန်"
    },
    page_title_terms: {
        en: "♡ terms of service",
        my: "♡ ဝန်ဆောင်မှု စည်းကမ်းချက်များ"
    },
    page_title_refund: {
        en: "♡ refund policy",
        my: "♡ ပြန်အမ်းငွေ မူဝါဒ"
    },
    page_title_shipping: {
        en: " ♡ shipping calculator",
        my: " ♡ ပို့ဆောင်ခ တွက်ချက်စက်"
    },
    page_title_checkout: {
        en: "♡ checkout",
        my: "♡ ငွေရှင်းရန်"
    },
    page_title_review: {
        en: "♡ leave review",
        my: "♡ အကြံပြုချက်ပေးရန်"
    },
    page_title_reviews: {
        en: " ♡ customer reviews",
        my: " ♡ ဝယ်ယူသူများ၏ အကြံပြုချက်များ"
    },
    page_title_myorders: {
        en: "♡ My Orders & Wishlist",
        my: "♡ ကျွန်ုပ်၏ အော်ဒါများနှင့် Wishlist"
    },
    page_title_omikuji: {
        en: "2027 bunny omikuji",
        my: "၂၀၂၇ ယုန်နတ်ကွန်း ကံစမ်းမဲလေး"
    },
    page_title_wishtree: {
        en: "wish tree!",
        my: "ဆုတောင်းသစ်ပင်လေး!"
    },
    page_title_changelog: {
        en: ". ݁₊ ⊹ . ݁ ♡ Site Updates & Changelog ݁ . ⊹ ₊ ݁.",
        my: ". ݁₊ ⊹ . ݁ ♡ ပြင်ဆင်ချက်များ ݁ . ⊹ ₊ ݁."
    },
    page_title_auth: {
        en: "♡ account",
        my: "♡ အကောင့်"
    },
    page_title_addressth: {
        en: "♡ buy thailand address",
        my: "♡ ထိုင်းနိုင်ငံ လိပ်စာငှားရမ်းရန်"
    },
    page_title_facebookth: {
        en: "♡ buy facebookth service",
        my: "♡ Facebook ဝန်ဆောင်မှု ရယူရန်"
    },
    page_title_shopth: {
        en: "♡ buy thailand shop",
        my: "♡ ထိုင်း website များမှ မှာယူရန်"
    },
    page_title_pforward: {
        en: "♡ QR payment",
        my: "♡ QR ငွေပေးချေခြင်း"
    },
    page_title_minori: {
        en: "♡ MINORIN",
        my: "♡ MINORIN"
    },

    /* ── index.html (homepage) ── */
    home_hero_title: {
        en: "all night, thinking of you.",
        my: "all night, thinking of you."
    },
    home_tagline: {
        en: "bringing your favourite goods home to you!",
        my: "သင်နှစ်သက်တဲ့ ပစ္စည်းလေးတွေကို အိမ်အရောက် သယ်ဆောင်ပေးနေပါတယ်ရှင့်!"
    },
    home_cta: {
        en: "place your order now ❤︎⁠",
        my: "အခုပဲ မှာယူလိုက်ပါ ❤︎⁠"
    },
    home_tutorial_hint: {
        en: 'need help? click <a href="/tutorial">here</a> to view tutorials!',
        my: 'အကူအညီ လိုအပ်ပါသလားရှင့်? လမ်းညွှန်ချက်ဗီဒီယို ကြည့်ရှုရန် <a href="/tutorial">ဒီနေရာလေးကို</a> နှိပ်ပေးပါနော်!'
    },
    home_highlights: {
        en: "fast air cargo shipments • custom personalized parcel tracking • currency conversion calculator",
        my: "လေကြောင်းလိုင်းဖြင့် အမြန်ဆုံး ပို့ဆောင်မှု • စိတ်ကြိုက်ပါဆယ်ခြေရာခံစနစ် • ငွေလဲနှုန်း အလွယ်တွက်စက်လေး"
    },
    home_links_title: {
        en: "♡ quick shortcuts & info ♡",
        my: "♡ အမြန်သွားရန် လင့်ခ်များနှင့် အချက်အလက်များ ♡"
    },
    home_link_track_title: {
        en: "♡ track your order",
        my: "♡ အော်ဒါအခြေအနေ စစ်ဆေးရန်"
    },
    home_link_track_desc: {
        en: "click here to check your parcel status & package details",
        my: "သင့်ပါဆယ်ထုပ်လေးရဲ့ လက်ရှိအခြေအနေနဲ့ အသေးစိတ် အချက်အလက်တွေကို ဒီနေရာမှာ အလွယ်တကူ စစ်ဆေးနိုင်ပါတယ်ရှင့်"
    },
    home_link_terms_title: {
        en: "♡ shipping fees calculator",
        my: "♡ ပို့ဆောင်ခ တွက်ချက်ရန်"
    },
    home_link_terms_desc: {
        en: "calculate your shipping fees before placing an order",
        my: "အော်ဒါမတင်ခင် ပို့ဆောင်ခ ဘယ်လောက်ကျမလဲဆိုတာ ကြိုပြီး တွက်ချက်ကြည့်လို့ ရပါတယ်ရှင့်"
    },
    home_link_faq_title: {
        en: "♡ contact us",
        my: "♡ ဆက်သွယ်မယ်"
    },
    home_link_faq_desc: {
        en: "click here if you have any questions or need help",
        my: "သိရှိလိုသမျှ မေးခွန်းများနှင့် အသေးစိတ် လမ်းညွှန်ချက်များကို စုံစမ်းမေးမြန်းဖို့ ညီမတို့ဆီ တိုက်ရိုက် စာပို့ချင်ရင် ဒီနေရာလေးကို နှိပ်လိုက်နော်"
    },
    home_quote_heading: {
        en: 'our story <br><span style="color: var(--accent-rose); font-size: 0.75rem; font-style: normal;"> </span>',
        my: 'ညီမတို့ရဲ့ ဇာတ်လမ်းလေး <br><span style="color: var(--accent-rose); font-size: 0.75rem; font-style: normal;"> </span>'
    },
    home_quote: {
        en: 'all night thinking of you named after the classic 2014 vocaloid song by TOKOTOKO, was originally conceived as personal project for just a few friends. it was created for the moments when distance feels a little too wide, and the things we want feel just a little too far out of reach. checkout all night thinking of you, by TOKOTOKO !',
        my: 'all night thinking of you ဆိုတဲ့ အမည်လေးကတော့ TOKOTOKO ရဲ့ နာမည်ကြီး 2014 Vocaloid သီချင်းလေးကို အစွဲပြုပြီး ပေးထားတာပါရှင့်။ အစပိုင်းတုန်းကတော့ သူငယ်ချင်း အနည်းငယ်အတွက်ပဲ ရည်ရွယ်ပြီး သီးသန့် personal project အဖြစ် စတင်ခဲ့တာ ဖြစ်ပါတယ်။ အကွာအဝေးတစ်ခုက အရမ်းကျယ်ပြောလွန်းနေတယ်လို့ ခံစားရတဲ့ အခိုက်အတန့်တွေနဲ့ ကိုယ်လိုချင်တဲ့ အရာလေးတွေက လက်လှမ်းမီဖို့ နည်းနည်းလေး ဝေးကွာလွန်းနေတဲ့ အချိန်မျိုးတွေအတွက် ဖန်တီးခဲ့တာ ဖြစ်ပါတယ်ရှင့်။ TOKOTOKO ရဲ့ all night thinking of you သီချင်းလေးကိုလည်း နားထောင်ကြည့်ပေးပါဦးနော်!'
    },
    home_hero_badge: {
        en: "♥︎ from japan to myanmar ♥︎",
        my: "✿ ဂျပန်မှ မြန်မာသို့ ✿"
    },
    home_ticket_title: {
        en: "parcel journey",
        my: "ပါဆယ်ခရီးစဉ်လေး"
    },
    home_ticket_sub: {
        en: "japan → yangon",
        my: "ဂျပန် → ရန်ကုန်"
    },
    home_ticket_status: {
        en: "on its way ♡",
        my: "လမ်းမှာ ရောက်လာနေပြီ ♡"
    },
    home_feat_air_title: {
        en: "fast air cargo",
        my: "လေကြောင်းဖြင့် အမြန်ပို့"
    },
    home_feat_air_desc: {
        en: "your parcel flies in by air for the quickest trip home.",
        my: "သင့်ပါဆယ်လေးကို လေကြောင်းလိုင်းဖြင့် အမြန်ဆုံး ပို့ဆောင်ပေးပါတယ်ရှင့်။"
    },
    home_feat_track_title: {
        en: "parcel tracking",
        my: "ပါဆယ်ခြေရာခံစနစ်"
    },
    home_feat_track_desc: {
        en: "follow every step from japan all the way to yangon.",
        my: "ဂျပန်ကနေ ရန်ကုန်အထိ အဆင့်တိုင်းကို ခြေရာခံကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    home_feat_calc_title: {
        en: "fee calculator",
        my: "ငွေတွက်စက်လေး"
    },
    home_feat_calc_desc: {
        en: "check yen prices and shipping costs before you order.",
        my: "အော်ဒါမတင်မီ ယန်းစျေးနှုန်းနဲ့ ပို့ဆောင်ခကို ကြိုတွက်ကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    home_how_script: {
        en: "how it works",
        my: "ဘယ်လိုအလုပ်လုပ်လဲ"
    },
    home_how_title: {
        en: "three little steps ♡",
        my: "လွယ်ကူတဲ့ အဆင့် ၃ ဆင့် ♡"
    },
    home_step1_title: {
        en: "pick your treasures",
        my: "ကြိုက်တဲ့ပစ္စည်း ရွေးပါ"
    },
    home_step1_desc: {
        en: "paste the link of anything you love from a japanese store.",
        my: "ဂျပန်ဆိုင်တွေကနေ ကြိုက်တဲ့ပစ္စည်းရဲ့ လင့်ခ်ကို ကူးထည့်လိုက်ပါ။"
    },
    home_step2_title: {
        en: "we buy &amp; ship",
        my: "ညီမတို့ ဝယ်ပြီး ပို့ပေးမယ်"
    },
    home_step2_desc: {
        en: "we purchase it for you and send it over by air cargo.",
        my: "ညီမတို့က ဝယ်ယူပေးပြီး လေကြောင်းဖြင့် ပို့ဆောင်ပေးပါမယ်ရှင့်။"
    },
    home_step3_title: {
        en: "track &amp; receive",
        my: "ခြေရာခံပြီး လက်ခံယူပါ"
    },
    home_step3_desc: {
        en: "watch your parcel's journey until it reaches your door.",
        my: "ပါဆယ်လေး အိမ်ရောက်သည်အထိ ခရီးစဉ်ကို စောင့်ကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    home_shops_script: {
        en: "where we shop",
        my: "ဘယ်ကဝယ်ပေးလဲ"
    },
    home_shops_title: {
        en: "your favourite japanese stores",
        my: "သင်ကြိုက်တဲ့ ဂျပန်ဆိုင်များ"
    },
    home_shops_other: {
        en: "&amp; any japanese site",
        my: "&amp; တခြားဂျပန်ဝဘ်ဆိုက်များ"
    },
    home_shops_note: {
        en: "paste any link and we'll take care of the rest ♡",
        my: "လင့်ခ်ကိုပဲ ကူးထည့်ပေးပါ၊ ကျန်တာ ညီမတို့ ဂရုစိုက်ပေးပါမယ် ♡"
    },
    home_about_story_btn: {
        en: "read our story",
        my: "ကျွန်ုပ်တို့ဇာတ်လမ်းဖတ်ရန်"
    },
    home_close_script: {
        en: "ready when you are",
        my: "အဆင်သင့်ဖြစ်ရင် စလိုက်ရအောင်"
    },
    home_close_text: {
        en: "your dream parcel is only a message away ♡",
        my: "သင့်အိပ်မက်ပါဆယ်လေးက မက်ဆေ့ချ်တစ်စောင်စာပဲ ဝေးပါတော့တယ် ♡"
    },

    /* ── order/index.html (Japan Proxy Order Desk) ── */
    order_desk_badge: {
        en: "✿ proxy order desk • 2 flights every month ✿",
        my: "✿ proxy အော်ဒါစားပွဲလေး • တစ်လ လေယာဉ် ၂ ကြိမ် ✿"
    },
    order_desk_sub: {
        en: "bringing your favourite goods home from Japan with extra care ♡",
        my: "ဂျပန်နိုင်ငံမှ သင်နှစ်သက်တဲ့ ပစ္စည်းလေးတွေကို မေတ္တာအပြည့်နဲ့ အိမ်အရောက် သယ်ဆောင်ပေးနေပါတယ်ရှင့် ♡"
    },
    order_main_title: {
        en: "place your order",
        my: "အော်ဒါတင်ပါ"
    },
    order_main_subtitle: {
        en: "choose where youre ordering from or <br> calculate shipping fees , read terms & refund policy ♡",
        my: "မှာယူမယ့်နေရာကို ရွေးချယ်မလား၊ ပို့ဆောင်ခ တွက်ချက်ကြည့်မလား <br> ဒါမှမဟုတ် terms & refund policy လေးတွေကို ဖတ်ရှုမလား စိတ်ကြိုက်ရွေးချယ်လို့ ရပါတယ်ရှင့် ♡"
    },
    order_country_jp_title: {
        en: "♡ order from japan.",
        my: "♡ ဂျပန်နိုင်ငံမှ မှာယူရန်။"
    },
    order_country_jp_desc: {
        en: "direct shopping from mercari, rakuten, surugaya, and more.",
        my: "Mercari, Rakuten, Surugaya နှင့် အခြားသော ဝဘ်ဆိုက်များမှ တိုက်ရိုက် ဝယ်ယူပေးခြင်း ဖြစ်ပါတယ်ရှင့်။"
    },
    order_country_th_title: {
        en: "♡ order from thailand.",
        my: "♡ ထိုင်းနိုင်ငံမှ မှာယူရန်။"
    },
    order_country_th_desc: {
        en: "shopping from shopee, aliexpress ,facebook, and private forwarding.",
        my: "Shopee, AliExpress, Facebook အပြင် လိပ်စာသုံး ဝန်ဆောင်မှုများပါ ရရှိနိုင်ပါတယ်ရှင့်။"
    },
    order_shipping_rates_title: {
        en: "shipping, rates & regulations.",
        my: "ပို့ဆောင်မှု နှုန်းထားများနှင့် စည်းကမ်းချက်များ။"
    },
    order_rule_calc_title: {
        en: "❤︎⁠ shipping fees calculator",
        my: "❤︎⁠ ပို့ဆောင်ခ တွက်ချက်စက်လေး"
    },
    order_rule_calc_desc: {
        en: "estimate your shipping costs before even placing an order.",
        my: "အော်ဒါမတင်မီ ပို့ဆောင်ခ မည်မျှကျသင့်မည်ကို ကြိုတင်ခန့်မှန်း တွက်ချက်ကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    order_rule_terms_title: {
        en: "❤︎⁠ terms and conditions",
        my: "❤︎⁠ ဝန်ဆောင်မှုဆိုင်ရာ စည်းကမ်းသတ်မှတ်ချက်များ"
    },
    order_rule_terms_desc: {
        en: "our terms & regulations, including prohibited items and customs information.",
        my: "တားမြစ်ပစ္စည်းများနှင့် အကောက်ခွန်ဆိုင်ရာ အချက်အလက်များ အပါအဝင် စည်းမျဉ်းစည်းကမ်းများ"
    },
    order_rule_refund_title: {
        en: "❤︎⁠ refund & coverage frameworks",
        my: "❤︎⁠ ပြန်အမ်းငွေနှင့် အာမခံချက်ပိုင်းဆိုင်ရာ မူဝါဒများ"
    },
    order_rule_refund_desc: {
        en: "refund eligibility and coverage details.",
        my: "ပြန်အမ်းငွေ ရရှိနိုင်မည့် အခြေအနေများနှင့် အသေးစိတ် အာမခံချက်များ"
    },
    order_back_action: {
        en: "← return to order selections",
        my: "← အော်ဒါရွေးချယ်မှုဆီ ပြန်သွားရန်"
    },
    order_jp_form_title: {
        en: "ordering from japan",
        my: "ဂျပန်နိုင်ငံမှ မှာယူခြင်း"
    },
    order_thailand_title: {
        en: "ordering from thailand",
        my: "ထိုင်းနိုင်ငံမှ မှာယူခြင်း"
    },
    order_thailand_subtitle: {
        en: "book custom proxy orders across major thai online marketplaces and facebook.",
        my: "ထိုင်းနိုင်ငံ၏ အဓိက အွန်လိုင်းဈေးကွက်များနှင့် Facebook ပေါ်မှ ပစ္စည်းများကို စိတ်ကြိုက် မှာယူနိုင်ပါတယ်ရှင့်။"
    },
    order_jp_cart_title: {
        en: "add item to your cart ♡",
        my: "ခြင်းတောင်းထဲ ပစ္စည်းထည့်ရန် ♡"
    },
    order_jp_link_label: {
        en: "paste your item link here.",
        my: "ပစ္စည်းလင့်ခ်ကို ဤနေရာတွင် ထည့်သွင်းပေးပါရှင့်။"
    },
    order_jp_link_placeholder: {
        en: "https://jp.mercari.com/item/...",
        my: "https://jp.mercari.com/item/..."
    },
    order_jp_price_label: {
        en: "list your item's price in yen.",
        my: "ပစ္စည်းစျေးနှုန်းကို Yen (ယန်း) ဖြင့် ထည့်သွင်းပေးပါနော်။"
    },
    order_jp_price_placeholder: {
        en: "e.g. 4500",
        my: "ဥပမာ 4500"
    },
    order_jp_add_action: {
        en: "add to cart ♡",
        my: "ခြင်းတောင်းထဲ ထည့်မည် ♡"
    },
    order_jp_calc_title: {
        en: "♡ yen price calculator",
        my: "♡ ယန်းစျေးနှုန်း တွက်ချက်စက်လေး"
    },
    order_calc_count: {
        en: "items registered",
        my: "မှတ်ပုံတင်ထားသော ပစ္စည်းများ"
    },
    order_calc_subtotal: {
        en: "base currency subtotal",
        my: "အခြေခံကုန်ကျငွေ စုစုပေါင်း"
    },
    order_calc_disclaimer: {
        en: "shipping fee is not included in this calculation. you have to pay them upon arrival. you can calculate your shipping fees before ordering in our shipping fees calculator.",
        my: "ဤတွက်ချက်မှုတွင် ပြည်ပပို့ဆောင်ခ မပါဝင်သေးပါရှင့်။ ပစ္စည်းရောက်ရှိချိန်မှသာ ပေးချေရမည် ဖြစ်ပါသည်။ အော်ဒါမတင်မီ ပို့ဆောင်ခကို ပို့ဆောင်ခတွက်ချက်စက်တွင် ကြိုတင်တွက်ချက်ကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    order_calc_disclaimer2: {
        en: "As of July 6, 2026, the expected waiting time is 1-2 weeks after warehouse arrival. However, due to the new Thai Airways excess baggage policy, shipping times may extend up to a month. By clicking CHECKOUT you acknowledge and accept these potential delays.",
        my: "၂၀၂၆ ခုနှစ်၊ ဇူလိုင်လ ၆ ရက်နေ့မှစ၍ ဂိုဒေါင်သို့ ပစ္စည်းရောက်ရှိပြီးနောက် မျှော်မှန်းစောင့်ဆိုင်းချိန်မှာ ၁ ပတ်မှ ၂ ပတ်အထိ ဖြစ်ပါသည်။ သို့သော်လည်း ထိုင်းလေကြောင်းလိုင်း (Thai Airways) ၏ ဝန်စည်အပိုသယ်ဆောင်ခွင့်ဆိုင်ရာ မူဝါဒအသစ်ကြောင့် ပစ္စည်းပို့ဆောင်ချိန်မှာ တစ်လအထိ ကြာမြင့်နိုင်ပါသည်ရှင့်။ Checkout ကို နှိပ်ခြင်းဖြင့် ဤသို့ ကြန့်ကြာမှုများ ရှိလာနိုင်သည်ကို သင်မှ သိရှိနားလည်ပြီး သဘောတူလက်ခံရာ ရောက်ပါသည်။"
    },
    order_calc_total: {
        en: "total:",
        my: "စုစုပေါင်း:"
    },
    order_checkout_action: {
        en: "checkout ♡",
        my: "ငွေရှင်းရန် ♡"
    },
    order_th_calc_title: {
        en: "♡ mmk to baht calculator",
        my: "♡ မြန်မာကျပ်ငွေမှ ဘတ်ငွေတွက်ချက်စက်လေး"
    },
    order_th_input_label: {
        en: "enter your desired amount in baht",
        my: "မှာယူလိုသော ဘတ် (Baht) ပမာဏကို ရိုက်ထည့်ပေးပါရှင့်"
    },
    order_th_baht_placeholder: {
        en: "e.g. 350",
        my: "ဥပမာ 350"
    },
    order_calc_fees: {
        en: "service fees (10%)",
        my: "ဝန်ဆောင်ခ (၁၀%)"
    },
    order_th_services_title: {
        en: "♡ our thailand services",
        my: "♡ ထိုင်းနိုင်ငံ ဝန်ဆောင်မှုများ"
    },
    thai_address: {
        en: "purchase our thai address.",
        my: "လိပ်စာဝယ်ယူခြင်း။"
    },
    thai_address_desc: {
        en: "accquire specialized coordinates for private routing.",
        my: "ကိုယ်တိုင်မှာယူလိုသူများအတွက် သီးသန့်လိပ်စာအချက်အလက် ပံ့ပိုးပေးခြင်း"
    },
    thai_fb: {
        en: "buy from facebook.",
        my: "Facebook ဆိုင်များမှ မှာယူခြင်း။"
    },
    thai_fb_desc: {
        en: "bids, auctions and sales.",
        my: "Group များနှင့် Page များမှ လေလံဆွဲခြင်းနှင့် တိုက်ရိုက်ရောင်းချမှုများ"
    },
    thai_shop: {
        en: "buy from shopee, aliexpress & online stores.",
        my: "Shopee, AliExpress နှင့် အခြားသော အွန်လိုင်းဆိုင်များမှ မှာယူခြင်း။"
    },
    thai_shop_desc: {
        en: "browse and purchase from various online marketplaces.",
        my: "ထိုင်းနိုင်ငံ၏ အမျိုးမျိုးသော အွန်လိုင်းဈေးကွက်များမှ ရှာဖွေမှာယူနိုင်ပါတယ်ရှင့်။"
    },
    thai_pfoward: {
        en: "QR payment",
        my: "QR ငွေပေးချေခြင်း"
    },
    thai_pforward_desc: {
        en: "We can clear your Thai website transactions for you by scanning your payment QR code",
        my: "သင့်ရဲ့ ငွေချေ QR Code ကို စကန်ဖတ်ပြီး ထိုင်းဝဘ်ဆိုက်များမှ ငွေပေးချေမှုလုပ်ငန်းစဉ်များကို ညီမတို့ဘက်က ရှင်းလင်းဆောင်ရွက်ပေးနိုင်ပါသည်ရှင့်"
    },
    order_alert_empty_cart: {
        en: "please add at least one item to your cart before checking out ♡",
        my: "ငွေမရှင်းမီ ခြင်းတောင်းထဲသို့ အနည်းဆုံး ပစ္စည်းတစ်ခု အရင်ထည့်ပေးပါဦးနော် ♡"
    },
    order_alert_fill_fields: {
        en: "Please fill in required fields.",
        my: "ကျေးဇူးပြု၍ လိုအပ်သော အကွက်များကို ဖြည့်စွက်ပေးပါရှင့်။"
    },
    order_alert_valid_value: {
        en: "Enter valid value.",
        my: "မှန်ကန်သော ဂဏန်းတန်ဖိုးကို ထည့်သွင်းပေးပါရှင့်။"
    },
    order_alert_valid_price: {
        en: "please enter a valid price.",
        my: "ကျေးဇူးပြု၍ မှန်ကန်သော စျေးနှုန်းကို ထည့်သွင်းပေးပါနော်။"
    },
    order_redirecting: {
        en: "redirecting... ♡",
        my: "ခေတ္တစောင့်ဆိုင်းပေးပါဦးနော်... ♡"
    },

    /* ── myorders & wishlist page ── */
    myorders_badge: {
        en: "✿ order tracker & starred wishlist ✿",
        my: "✿ အော်ဒါခြေရာခံစနစ်နှင့် သိမ်းထားသော Wishlist ✿"
    },
    myorders_hero_title: {
        en: "my ongoing orders ♡",
        my: "ယခု အော်ဒါများ ♡"
    },
    myorders_hero_subtitle: {
        en: "view your order status and details ♡",
        my: "သင့်အော်ဒါ၏ လက်ရှိအခြေအနေနှင့် အသေးစိတ်ကို ကြည့်ရှုပါ ♡"
    },
    myorders_edit_btn: {
        en: "want to edit your order? ♡",
        my: "အော်ဒါ ပြင်ဆင်လိုပါသလား? ♡"
    },
    myorders_edit_note: {
        en: "* please note: some edits may not be available after an order has been purchased ♡",
        my: "* သတိပြုရန်: အော်ဒါ ဝယ်ယူပြီးပါက အချို့ အချက်အလက်များ ပြင်ဆင်၍ မရနိုင်ပါရှင့် ♡"
    },
    myorders_loading: {
        en: "loading your orders... ♡",
        my: "အော်ဒါများ ရယူနေပါသည်... ♡"
    },
    myorders_empty: {
        en: "you haven't placed any orders yet ♡",
        my: "သင် အော်ဒါ မတင်ရသေးပါရှင့် ♡"
    },
    myorders_no_search_match: {
        en: "no matching orders found ♡",
        my: "ရှာဖွေမှုနှင့် ကိုက်ညီသော အော်ဒါ မတွေ့ပါရှင့် ♡"
    },
    myorders_search_ph: {
        en: "search by code, item, or status... ♡",
        my: "ကုတ်နံပါတ်၊ ပစ္စည်း သို့မဟုတ် အခြေအနေဖြင့် ရှာဖွေပါ... ♡"
    },
    myorders_filter_all: {
        en: "filter: all statuses ♡",
        my: "စစ်ထုတ်ရန်: အခြေအနေအားလုံး ♡"
    },
    myorders_sort_newest: {
        en: "sort: newest first ♡",
        my: "စီရန်: အသစ်ဆုံး အရင်ပြမည် ♡"
    },
    myorders_sort_oldest: {
        en: "sort: oldest first ♡",
        my: "စီရန်: အဟောင်းဆုံး အရင်ပြမည် ♡"
    },
    myorders_recipient: {
        en: "recipient:",
        my: "လက်ခံသူ:"
    },
    myorders_payment: {
        en: "payment method:",
        my: "ငွေပေးချေမှု:"
    },
    myorders_amountleft: {
        en: "amount remaining:",
        my: "ကျန်ရှိငွေ:"
    },
    myorders_lasttime: {
        en: "last updated:",
        my: "နောက်ဆုံးပြင်ဆင်ချိန်:"
    },
    myorders_items: {
        en: "items(s):",
        my: "ပစ္စည်းများ:"
    },
    myorders_note: {
        en: "note:",
        my: "မှတ်ချက်:"
    },
    myorders_total: {
        en: "total:",
        my: "စုစုပေါင်း:"
    },
    myorders_status: {
        en: "status:",
        my: "အခြေအနေ:"
    },
    myorders_not_specified: {
        en: "not specified",
        my: "သတ်မှတ်မထားပါ"
    },
    myorders_warehouse_photo: {
        en: "warehouse arrival photo",
        my: "ဂိုဒေါင်ရောက်ရှိ ဓာတ်ပုံလေး"
    },
    wishlist_section_title: {
        en: "my saved wishlist",
        my: "သိမ်းဆည်းထားသော Wishlist"
    },
    wishlist_loading: {
        en: "loading your wishlist items...",
        my: "သိမ်းဆည်းထားသော ပစ္စည်းများကို ရယူနေပါသည်ရှင့်..."
    },
    wishlist_empty: {
        en: "no saved items yet — tap ☆ save on the order page to bookmark items ♡",
        my: "သိမ်းထားသော ပစ္စည်း မရှိသေးပါရှင့် — အော်ဒါစာမျက်နှာတွင် ☆ save ကိုနှိပ်ပြီး သိမ်းထားနိုင်ပါတယ်နော် ♡"
    },
    wishlist_buy_btn: {
        en: "Buy ♡",
        my: "ဝယ်ယူမည် ♡"
    },

    /* ── 2027 bunny omikuji page ── */
    omikuji_subtitle: {
        en: "2027年 ♡ all night thinking of you",
        my: "၂၀၂၇ ခုနှစ် ♡ all night thinking of you"
    },
    omikuji_prompt: {
        en: "tap the wooden box to draw one of 200 new year blessings ♡",
        my: "နှစ်သစ်ဆုမွန်ကောင်းလေး ရယူဖို့ သစ်သားသေတ္တာလေးကို နှိပ်လိုက်ပါနော် ♡"
    },
    omikuji_keep_btn: {
        en: "♡ keep slip",
        my: "♡ ကံစမ်းစာရွက် သိမ်းမည်"
    },
    omikuji_savor_btn: {
        en: "✦ sit with this",
        my: "✦ ခဏလောက် ခံစားကြည့်မည်"
    },
    omikuji_again_btn: {
        en: "draw another ↺",
        my: "နောက်တစ်ခု ထပ်နှိုက်မည် ↺"
    },
    omikuji_dock_sub: {
        en: "unique blessings are waiting at usagi jinja ♡",
        my: "ယုန်နတ်ကွန်းလေးမှာ ဆုမွန်ကောင်းလေးတွေ စောင့်ကြိုနေပါတယ်ရှင့် ♡"
    },
    omikuji_pocket_btn: {
        en: "📜 saved slips",
        my: "📜 သိမ်းထားသော စာရွက်များ"
    },
    omikuji_draw_btn: {
        en: "shake box ♡",
        my: "သေတ္တာလှုပ်မည် ♡"
    },
    omikuji_savor_tag: {
        en: "✦ quiet minute",
        my: "✦ အေးချမ်းသော တစ်မိနစ်"
    },
    omikuji_savor_heading: {
        en: "let this blessing sink in for a second ♡",
        my: "ဒီဆုမွန်ကောင်းလေးကို ခဏလောက် ခံစားကြည့်လိုက်ပါဦးနော် ♡"
    },
    omikuji_pocket_heading: {
        en: "your kept omikuji slips ♡",
        my: "သင်သိမ်းဆည်းထားသော ကံစမ်းစာရွက်လေးများ ♡"
    },
    omikuji_close_btn: {
        en: "close ♡",
        my: "ပိတ်မည် ♡"
    },

    /* ── checkout journal page ── */
    checkout_desk_badge: {
        en: "✿ proxy order desk • step-by-step confirmation ✿",
        my: "✿ proxy အော်ဒါစားပွဲလေး • အဆင့်ဆင့် အတည်ပြုခြင်း ✿"
    },
    checkout_main_title: {
        en: "checkout journal",
        my: "ငွေရှင်းရန် ဂျာနယ်"
    },
    checkout_main_subtitle: {
        en: "complete your order details below (˶ᵔ ᵕ ᵔ˶)",
        my: "အောက်တွင် သင်၏ အော်ဒါအသေးစိတ်များကို ဖြည့်စွက်ပေးပါနော် (˶ᵔ ᵕ ᵔ˶)"
    },
    checkout_step1_title: {
        en: "♡ welcome to checkout",
        my: "♡ ငွေရှင်းစနစ်မှ ကြိုဆိုပါတယ်ရှင့်"
    },
    checkout_step1_desc: {
        en: "Follow the guided steps to complete your proxy order.",
        my: "သင်၏ အော်ဒါကို ပြီးမြောက်ရန် လမ်းညွှန်ထားသည့် အဆင့်အတိုင်း လုပ်ဆောင်ပေးပါနော်။"
    },
    checkout_step1_btn_start: {
        en: "begin order placement ➔",
        my: "အော်ဒါ စတင်တင်မည် ➔"
    },
    checkout_step1_btn_return: {
        en: "return to shop",
        my: "ဆိုင်သို့ ပြန်သွားမည်"
    },
    checkout_step2_title: {
        en: "♡ review items",
        my: "♡ ပစ္စည်းများ စစ်ဆေးရန်"
    },
    checkout_step2_loading: {
        en: "Loading cart details...",
        my: "ခြင်းတောင်း အသေးစိတ်များကို ရယူနေပါသည်..."
    },
    checkout_step2_btn_next: {
        en: "proceed to terms ➔",
        my: "စည်းကမ်းချက်များသို့ ဆက်သွားမည် ➔"
    },
    checkout_btn_back: {
        en: "back",
        my: "နောက်သို့"
    },
    checkout_step3_title: {
        en: "♡ terms & conditions",
        my: "♡ ဝန်ဆောင်မှု စည်းကမ်းချက်များ"
    },
    checkout_step3_terms_body: {
        en: "• By placing a proxy order, you acknowledge and agree to the terms below.<br>• Once an order has been submitted, it cannot be canceled, modified, or withdrawn.<br>• After we send a confirmation update, you must complete your payment within 12 hours.<br>• Failure to complete payment may result in order cancellation and restriction from using our services in the future.<br>• All proxy services are final.<br>• Refunds or compensations are only provided if items are lost or damaged while in our physical possession (upon Yangon arrival).<br>• Photos, packaging, and details of all orders may be featured in our public shop advertisements, TikTok, and social media showcases.<br>• Customers must fill in all contact, shipping, and order information thoroughly and accurately; we are not liable for delivery issues caused by incomplete details.<br>• Refunds, chargebacks, or cancellations will not be accepted unless the seller cancels the order, the item becomes unavailable after purchase, or we are unable to complete the transaction.<br>• Customers are responsible for reviewing item details, prices, conditions, and descriptions before order submission.<br>• We are not responsible for changes of mind, accidental purchases, or misunderstandings regarding item listings.<br>• We are not liable for international shipping delays or customs holds originating from overseas.",
        my: "• အော်ဒါတင်ခြင်းဖြင့် အောက်ပါအချက်အလက်များကို သင်က သိရှိသဘောတူပြီးဖြစ်ကြောင်း အတည်ပြုရာရောက်ပါသည် -<br>• အော်ဒါတစ်ခုကို တင်သွင်းပြီးသွားပါက ပယ်ဖျက်ခြင်း၊ ပြင်ဆင်ခြင်း သို့မဟုတ် ပြန်လည်ရုပ်သိမ်းခြင်း လုံးဝပြုလုပ်၍မရပါ။<br>• အတည်ပြုချက် (confirmation update) ပို့ပြီးနောက် ၁၂ နာရီအတွင်း ငွေပေးချေမှုကို အပြီးသတ်ရပါမည်။<br>• ငွေပေးချေမှု အပြီးမသတ်ပါက အော်ဒါပယ်ဖျက်ခြင်း ခံရနိုင်သည့်အပြင် နောင်တွင် ဝန်ဆောင်မှုများကို အသုံးပြုခွင့် ကန့်သတ်ခံရနိုင်ပါသည်။<br>• ဝန်ဆောင်မှုအားလုံးသည် အပြီးသတ်ဖြစ်ပါသည်။<br>• ပစ္စည်းများသည် ကျွန်ုပ်တို့၏ လက်ဝယ်ရောက်ရှိချိန် (ရန်ကုန်ရောက်ရှိချိန်) တွင်မှ ပျောက်ဆုံး သို့မဟုတ် ပျက်စီးမှသာ လျော်ကြေး သို့မဟုတ် ငွေပြန်အမ်းခြင်းကို ပြုလုပ်ပေးပါမည်။<br>• အော်ဒါပစ္စည်းများနှင့် ပတ်သက်သည့် ပုံရိပ်များနှင့် အချက်အလက်များကို ကျွန်ုပ်တို့၏ ဆိုရှယ်မီဒီယာ ကြော်ငြာများ၊ TikTok နှင့် ရှိုးကေ့စ်များတွင် ကြော်ငြာအဖြစ် အသုံးပြုခွင့်ရှိသည်။<br>• ဝယ်ယူသူများသည် ဆက်သွယ်ရန်၊ ပို့ဆောင်ရန်နှင့် အော်ဒါအချက်အလက်များကို ပြည့်စုံမှန်ကန်စွာ ဖြည့်သွင်းရမည်ဖြစ်ပြီး အချက်အလက် မပြည့်စုံမှုကြောင့် ဖြစ်ပေါ်လာသော ပြဿနာများအတွက် တာဝန်မယူပါ။<br>• ရောင်းချသူဘက်က အော်ဒါပယ်ဖျက်ခြင်း၊ ဝယ်ယူပြီးနောက် ပစ္စည်းပြတ်လပ်သွားခြင်း သို့မဟုတ် ညီမတို့ဘက်က ငွေလွှဲပြောင်းမှုကို အပြီးမသတ်နိုင်ခြင်းတို့မှလွဲ၍ ငွေပြန်အမ်းခြင်း (refunds)၊ ပြန်လည်တောင်းခံခြင်း (chargebacks) သို့မဟုတ် အော်ဒါပယ်ဖျက်ခြင်းများကို လက်ခံမည်မဟုတ်ပါ။<br>• ဝယ်ယူသူများသည် အော်ဒါမတင်မီ ပစ္စည်းအသေးစိတ်၊ စျေးနှုန်း၊ အခြေအနေနှင့် ဖော်ပြချက်များကို သေချာစစ်ဆေးရန် တာဝန်ရှိပါသည်။<br>• စိတ်ပြောင်းသွားခြင်း၊ မှားယွင်းဝယ်မိခြင်းနှင့် ပစ္စည်းအကြောင်းအရာအပေါ် နားလည်မှုလွဲမှားခြင်းတို့အတွက် တာဝန်ယူမည်မဟုတ်ပါ။<br>• နိုင်ငံတကာ ပို့ဆောင်ရေး နောက်ကျခြင်း သို့မဟုတ် အကောက်ခွန် ကြန့်ကြာမှုများအတွက် တာဝန်မယူပါ။"
    },
    checkout_step3_terms_agree: {
        en: "i agree to all proxy purchasing terms & conditions",
        my: "Proxy ဝယ်ယူရေး ဆိုင်ရာ စည်းကမ်းချက်များ အားလုံးကို သဘောတူပါသည်"
    },
    checkout_step3_btn_next: {
        en: "continue to address ➔",
        my: "လိပ်စာဖြည့်သွင်းရန် ဆက်သွားမည် ➔"
    },
    checkout_step4_title: {
        en: "♡ delivery address",
        my: "♡ ပို့ဆောင်ပေးရမည့် လိပ်စာ"
    },
    checkout_step4_saved_address_label: {
        en: "Saved Addresses",
        my: "သိမ်းဆည်းထားသော လိပ်စာများ"
    },
    checkout_step4_add_new_address: {
        en: "+ Add New Address",
        my: "+ လိပ်စာအသစ် ထည့်မည်"
    },
    checkout_step4_name_label: {
        en: "Recipient Full Name *",
        my: "လက်ခံသူ နာမည်အပြည့်အစုံ *"
    },
    checkout_step4_name_ph: {
        en: "Full Name",
        my: "နာမည်အပြည့်အစုံ"
    },
    checkout_step4_province_label: {
        en: "Province / State *",
        my: "တိုင်းဒေသကြီး / ပြည်နယ် *"
    },
    checkout_step4_province_ph: {
        en: "Yangon, Mandalay, etc.",
        my: "ရန်ကုန်၊ မန္တလေး စသည်ဖြင့်"
    },
    checkout_step4_city_label: {
        en: "City *",
        my: "မြို့ *"
    },
    checkout_step4_city_ph: {
        en: "City",
        my: "မြို့"
    },
    checkout_step4_township_label: {
        en: "Township *",
        my: "မြို့နယ် *"
    },
    checkout_step4_township_ph: {
        en: "Township",
        my: "မြို့နယ်"
    },
    checkout_step4_phone_label: {
        en: "Phone Number(s) *",
        my: "ဖုန်းနံပါတ် *"
    },
    checkout_step4_phone_ph: {
        en: "09-XXX-XXX-XXX",
        my: "09-XXX-XXX-XXX"
    },
    checkout_step4_address_label: {
        en: "Full Delivery Address *",
        my: "လိပ်စာ အပြည့်အစုံ *"
    },
    checkout_step4_address_ph: {
        en: "Street name, house number, apartment, landmark",
        my: "လမ်းအမည်၊ အိမ်နံပါတ်၊ တိုက်ခန်း၊ အမှတ်အသား"
    },
    checkout_step4_telegram_label: {
        en: "Telegram Username *",
        my: "Telegram Username *"
    },
    checkout_step4_telegram_ph: {
        en: "@username",
        my: "@username"
    },
    checkout_step4_no_telegram: {
        en: "I don't have Telegram",
        my: "Telegram အကောင့် မရှိပါ"
    },
    checkout_step4_alt_social_label: {
        en: "Preferred Social Media Platform & Account Name *",
        my: "ဆက်သွယ်ရန် လူမှုကွန်ရက် ပလက်ဖောင်းနှင့် အကောင့်အမည် *"
    },
    checkout_step4_no_tiktok_note: {
        en: "* Note: We do not accept or check TikTok DMs for order communications. Please provide an active Instagram, Facebook, Viber, or Discord account name.",
        my: "* မှတ်ချက် - အော်ဒါ ဆက်သွယ်ဆောင်ရွက်ရန်အတွက် TikTok DM များကို လက်ခံစစ်ဆေးမည် မဟုတ်ပါရှင့်။ ကျေးဇူးပြု၍ အသုံးပြုနေသော Instagram, Facebook, Viber သို့မဟုတ် Discord အကောင့်အမည်ကို ပေးပို့ပေးပါရန်။"
    },
    checkout_step4_alt_social_placeholder: {
        en: "e.g., Instagram: @username / Facebook: Profile Name / Viber: Phone Number",
        my: "ဥပမာ - Instagram: @username / Facebook: အကောင့်အမည် / Viber: ဖုန်းနံပါတ်"
    },
    checkout_step4_notes_label: {
        en: "Delivery Note (Optional)",
        my: "ပို့ဆောင်ရေး မှတ်ချက် (စိတ်ကြိုက်)"
    },
    checkout_step4_notes_ph: {
        en: "e.g., Call before delivery",
        my: "ဥပမာ - မပို့မီ ဖုန်းကြိုဆက်ပေးပါ"
    },
    checkout_step4_save_address: {
        en: "Save this address to my account for future orders",
        my: "နောက်နောင် အော်ဒါများအတွက် ဤလိပ်စာကို သိမ်းဆည်းထားမည်"
    },
    checkout_step4_btn_next: {
        en: "continue to payment ➔",
        my: "ငွေပေးချေမှုသို့ ဆက်သွားမည် ➔"
    },
    checkout_step5_title: {
        en: "♡ payment details",
        my: "♡ ငွေပေးချေမှု အသေးစိတ်"
    },
    checkout_step5_promo_label: {
        en: "Discount Code",
        my: "လျှော့စျေး ကူပွန်ကုတ်"
    },
    checkout_step5_promo_ph: {
        en: "Enter promo code",
        my: "ကူပွန်ကုတ် ရိုက်ထည့်ပါ"
    },
    checkout_step5_promo_btn: {
        en: "Apply",
        my: "အသုံးပြုမည်"
    },
    checkout_step5_payment_method_label: {
        en: "Payment Method *",
        my: "ငွေပေးချေမှု နည်းလမ်း *"
    },
    checkout_step5_upload_label: {
        en: "Upload Payment Screenshot *",
        my: "ငွေလွှဲပြေစာ Screenshot တင်ပေးပါ *"
    },
    checkout_step5_upload_dropzone_text: {
        en: "Click to select or drag & drop receipt screenshot",
        my: "ငွေလွှဲပြေစာ ဓာတ်ပုံကို ရွေးချယ်ရန် နှိပ်ပါ သို့မဟုတ် ဖိုင်ဆွဲထည့်ပါ"
    },
    checkout_step5_upload_support_text: {
        en: "Supports PNG, JPG, JPEG (Max 5MB)",
        my: "PNG, JPG, JPEG ဖိုင်များကို လက်ခံပါသည် (အများဆုံး 5MB)"
    },
    checkout_step5_btn_submit: {
        en: "place order now ➔",
        my: "အော်ဒါ အတည်ပြုမည် ➔"
    },
    checkout_step6_title: {
        en: "♡ thank you for your order!",
        my: "♡ အော်ဒါ တင်ပေးသည့်အတွက် ကျေးဇူးတင်ပါတယ်ရှင့်!"
    },
    checkout_step6_desc: {
        en: "We will process your order as soon as possible.<br>Service hours: <strong>4:00 AM to 9:00 PM (GMT +6:30)</strong>.<br>View your order status live via your tracking code below.",
        my: "သင်၏ အော်ဒါကို အမြန်ဆုံး ဆောင်ရွက်ပေးသွားပါမည်။<br>ဝန်ဆောင်မှု နာရီများ - <strong>မနက် ၄:၀၀ မှ ည ၉:၀၀ အထိ (GMT +6:30)</strong>။<br>အောက်ပါ Tracking code ဖြင့် သင်၏ အော်ဒါ အခြေအနေကို တိုက်ရိုက် ကြည့်ရှုနိုင်ပါသည်။"
    },
    checkout_step6_tracking_label: {
        en: "tracking reference code",
        my: "Tracking အမှတ်စဉ် ကုတ်"
    },
    checkout_step6_btn_track: {
        en: "view live order status ➔",
        my: "အော်ဒါ အခြေအနေ စစ်ဆေးမည် ➔"
    },
    checkout_summary_title: {
        en: "♡ order breakdown",
        my: "♡ ကျသင့်ငွေ အသေးစိတ်"
    },
    checkout_summary_subtotal: {
        en: "Items Subtotal",
        my: "ပစ္စည်း ကျသင့်ငွေ စုစုပေါင်း"
    },
    checkout_summary_discount: {
        en: "Discount Applied",
        my: "လျှော့စျေး"
    },
    checkout_summary_fee: {
        en: "Transaction / Fee",
        my: "ဝန်ဆောင်ခ / ငွေလွှဲခ"
    },
    checkout_summary_total_label: {
        en: "total order costs",
        my: "စုစုပေါင်း ကျသင့်ငွေ"
    },
    checkout_notice_shipping_title: {
        en: "♡ shipping calculation notice",
        my: "♡ ပို့ဆောင်ခ ဆိုင်ရာ အသိပေးချက်"
    },
    checkout_notice_shipping_desc: {
        en: "International shipping & local delivery fees are <u>not</u> included in this subtotal. They are billed separately when your package arrives in Yangon!",
        my: "ပြည်ပ ပို့ဆောင်ခ နှင့် ဒေသတွင်း ပို့ဆောင်ခများ <u>မပါဝင်သေးပါ</u>။ ပစ္စည်း ရန်ကုန်သို့ ရောက်ရှိချိန်မှသာ သီးသန့် ပေးချေရမည် ဖြစ်ပါသည်။"
    },
    checkout_notice_speed_title: {
        en: "♡ service & processing speed",
        my: "♡ ဝန်ဆောင်မှုနှင့် ဆောင်ရွက်ပေးချိန်"
    },
    checkout_notice_speed_desc: {
        en: "Orders submitted outside operational hours will be processed promptly at 4:00 AM. Thank you for shopping with us (˶ᵔ ᵕ ᵔ˶).",
        my: "ဝန်ဆောင်မှု နာရီပြင်ပတွင် တင်ထားသော အော်ဒါများကို မနက် ၄:၀၀ နာရီတွင် အမြန်ဆုံး ဆောင်ရွက်ပေးပါမည်။ အားပေးမှုကို ကျေးဇူးတင်ပါတယ်ရှင့် (˶ᵔ ᵕ ᵔ˶)။"
    },
    checkout_success_title: {
        en: "order received!",
        my: "အော်ဒါ လက်ခံရရှိသွားပါပြီရှင့်!"
    },
    checkout_success_msg: {
        en: "your cart has been processed. i'll review your receipt verification as soon as i get a break from classes!",
        my: "သင်၏ အော်ဒါကို စနစ်တကျ လက်ခံရရှိပြီး ဖြစ်ပါသည်။ အားလပ်ချိန်ရသည်နှင့် ချက်ချင်း ငွေလွှဲပြေစာအတည်ပြုချက်ကို သေသေချာချာ စစ်ဆေးပေးသွားမည် ဖြစ်ပါတယ်ရှင့်!"
    },
    checkout_back_home: {
        en: "back to home",
        my: "ပင်မစာမျက်နှာဆီ ပြန်သွားမည်"
    },

    /* ── contact us & parcel hub page ── */
    contact_badge: {
        en: "♡ Student-Run Studio",
        my: "♡ ကျောင်းသူနှစ်ဦး ဦးစီးသော စတူဒီယို"
    },
    contact_title: {
        en: "contact us",
        my: "ဆက်သွယ်ရန်"
    },
    contact_subtitle: {
        en: "this service is lovingly operated by two university students, but we always try our best to reply as swiftly as possible. reach out if you have questions about an order, a specific item, or just want to say hi ♡",
        my: "ဒီဝန်ဆောင်မှုလေးကို တက္ကသိုလ်ကျောင်းသူ နှစ်ဦးနဲ့ လည်ပတ်နေတာ ဖြစ်ပေမဲ့ အမြဲတမ်း အမြန်ဆုံး ပြန်စာပို့ပေးနိုင်ဖို့ အစွမ်းကုန် ကြိုးစားနေကြပါတယ်ရှင့်။ အော်ဒါနဲ့ ပတ်သက်တာဖြစ်ဖြစ်၊ သီးသန့် ပစ္စည်းတစ်ခုခု အကြောင်းဖြစ်ဖြစ် မေးမြန်းချင်တာရှိရင် ဒါမှမဟုတ် လာပြီး နှုတ်ဆက်ချင်ရုံ သက်သက်ပဲ ဖြစ်ဖြစ် အချိန်မရွေး ဆက်သွယ်လာခဲ့ပေးပါဦးနော် ♡"
    },
    contact_tg_label: {
        en: "official telegram channel",
        my: "official Telegram Channel"
    },
    contact_fb_label: {
        en: "official facebook page",
        my: "official Facebook Page"
    },
    contact_tt_label: {
        en: "official tiktok account",
        my: "official TikTok Account"
    },
    contact_tele_label: {
        en: "direct telegram dms",
        my: "official Telegram Account (Direct DMs)"
    },
    net_hero_sub: {
        en: "a small business with a lot of parcels. come say hi, peek behind the scenes, and meet the team ♡",
        my: "ပါဆယ်တွေအများကြီးနဲ့ လုပ်ငန်းသေးသေးလေးတစ်ခု။ လာနှုတ်ဆက်ပါ၊ နောက်ကွယ်က အလုပ်လုပ်ပုံကို ချောင်းကြည့်ပြီး အဖွဲ့လေးကို ခင်ဖို့လာခဲ့ပါနော် ♡"
    },
    net_badge: {
        en: "♡ small business",
        my: "♡ လုပ်ငန်းသေးသေးလေး"
    },
    net_support_note: {
        en: "got a problem with an order? message us directly on telegram with your tracking code and we'll look into it.",
        my: "အော်ဒါနဲ့ ပြဿနာရှိရင် Tracking code နဲ့အတူ Telegram မှာ တိုက်ရိုက်စာပို့ပေးပါ၊ ညီမတို့ စစ်ဆေးပေးပါမယ်ရှင့်။"
    },
    net_jump_about: {
        en: "about us",
        my: "ကျွန်ုပ်တို့အကြောင်း"
    },
    net_jump_deliveries: {
        en: "deliveries",
        my: "ပို့ပြီးသော ပါဆယ်များ"
    },
    net_jump_how: {
        en: "how it works",
        my: "ဘယ်လိုအလုပ်လုပ်လဲ"
    },
    net_jump_team: {
        en: "the team",
        my: "အဖွဲ့လေး"
    },
    net_jump_connect: {
        en: "connect",
        my: "ချိတ်ဆက်ရန်"
    },
    net_jump_find: {
        en: "find us",
        my: "ဆက်သွယ်ရန်"
    },
    net_about_title: {
        en: "♡ A Small Shop With A Big Heart ♡",
        my: "♡ နှလုံးသားကြီးမားတဲ့ ဆိုင်ငယ်လေး ♡"
    },
    net_about_p1: {
        en: "we started all night thinking of you to bring far-away treasures a little closer to home. every parcel is checked and handled with care, from the moment it's bought to the moment it reaches you.",
        my: "ဝေးကွာနေတဲ့ ရတနာလေးတွေကို အိမ်နားလေး ပိုနီးအောင် ပို့ပေးချင်လို့ all night thinking of you ကို စတင်ခဲ့တာပါရှင့်။ ပါဆယ်တိုင်းကို ဝယ်ယူတဲ့အချိန်ကစပြီး သင့်လက်ထဲရောက်တဲ့အထိ သေချာစစ်ဆေးပြီး ဂရုစိုက်ကိုင်တွယ်ပေးပါတယ်။"
    },
    net_about_p2: {
        en: "no faceless corporation, just a small team that cares about your little pieces of joy arriving safely ♡",
        my: "မျက်နှာမဲ့ကုမ္ပဏီကြီးမဟုတ်ဘဲ သင့်ရဲ့ ပျော်ရွှင်မှုလေးတွေ ဘေးကင်းစွာ ရောက်ဖို့ ဂရုစိုက်တဲ့ အဖွဲ့ငယ်လေးပါရှင့် ♡"
    },
    net_stat1: {
        en: "parcels sent",
        my: "ပို့ပြီးသော ပါဆယ်"
    },
    net_stat2: {
        en: "happy buyers",
        my: "ကျေနပ်သော ဖောက်သည်"
    },
    net_stat3: {
        en: "cities reached",
        my: "ပို့ဆောင်ပေးခဲ့တဲ့ မြို့နယ်များ"
    },
    net_stat4: {
        en: "months open",
        my: "ဖွင့်ထားသည့် လ"
    },
    net_del_script: {
        en: "memory lane",
        my: "အမှတ်တရလမ်းလေး"
    },
    net_del_title: {
        en: "♡ Past Deliveries ♡",
        my: "♡ ပို့ပြီးသော ပါဆယ်များ ♡"
    },
    net_del_sub: {
        en: "a few little parcels we've sent home ♡",
        my: "အိမ်ပြန်ပို့ပေးခဲ့တဲ့ ပါဆယ်လေးတချို့ ♡"
    },
    net_how_script: {
        en: "behind the scenes",
        my: "နောက်ကွယ်မှ ပုံရိပ်"
    },
    net_how_title: {
        en: "♡ How Our System Works ♡",
        my: "♡ ညီမတို့စနစ် ဘယ်လိုအလုပ်လုပ်လဲ ♡"
    },
    net_how_sub: {
        en: "from your link to your doorstep, every stop along the way ♡",
        my: "သင့်လင့်ခ်ကနေ အိမ်တံခါးအထိ၊ လမ်းတစ်လျှောက် ရပ်နားသမျှ ♡"
    },
    net_how1_t: {
        en: "you send a link",
        my: "လင့်ခ်ပို့ပါ"
    },
    net_how1_d: {
        en: "paste your item link and price into the order desk.",
        my: "ပစ္စည်းလင့်ခ်နဲ့ စျေးနှုန်းကို အော်ဒါစားပွဲလေးမှာ ထည့်လိုက်ရုံပါပဲရှင့်။"
    },
    net_how2_t: {
        en: "we buy it",
        my: "ညီမတို့ ဝယ်ပေးမယ်"
    },
    net_how2_d: {
        en: "we purchase your item and send you a confirmation update.",
        my: "ပစ္စည်းကို ဝယ်ပြီး အတည်ပြုချက်ကို ပို့ပေးပါမယ်ရှင့်။"
    },
    net_how3_t: {
        en: "warehouse check",
        my: "ဂိုဒေါင်စစ်ဆေးခြင်း"
    },
    net_how3_d: {
        en: "your parcel arrives at our overseas warehouse and gets checked.",
        my: "ပါဆယ်က ပြည်ပဂိုဒေါင်ရောက်ပြီး သေချာစစ်ဆေးပါတယ်ရှင့်။"
    },
    net_how4_t: {
        en: "air cargo flight",
        my: "လေကြောင်းခရီး"
    },
    net_how4_d: {
        en: "everything flies to myanmar by air, and you can track it live.",
        my: "အားလုံးကို လေကြောင်းဖြင့် မြန်မာသို့ ပို့ပြီး တိုက်ရိုက်ခြေရာခံနိုင်ပါတယ်။"
    },
    net_how5_t: {
        en: "yangon & your door",
        my: "ရန်ကုန်နှင့် အိမ်တံခါး"
    },
    net_how5_d: {
        en: "we check it again in yangon, then deliver or you pick it up.",
        my: "ရန်ကုန်မှာ ထပ်စစ်ပြီး ပို့ပေးမယ် ဒါမှမဟုတ် လာယူနိုင်ပါတယ်ရှင့်။"
    },
    net_conn_script: {
        en: "let's link up",
        my: "ချိတ်ဆက်ကြစို့"
    },
    net_conn_title: {
        en: "grow the network with us",
        my: "ကွန်ရက်ကို အတူတူ ကြီးထွားစေကြစို့"
    },
    net_conn_sub: {
        en: "whether you're a shop, a creator or just curious, we'd love to hear from you ♡",
        my: "ဆိုင်ပိုင်ရှင်ဖြစ်စေ၊ creator ဖြစ်စေ၊ သိချင်စိတ်ကြောင့်ဖြစ်စေ အသံကြားရရင် ဝမ်းသာပါတယ် ♡"
    },
    net_conn1_t: {
        en: "telegram dms",
        my: "Telegram DMs"
    },
    net_conn1_d: {
        en: "feel free to reach out and ask us questions!",
        my: "မေးစရာရှိရင် အမြဲတမ်း ဆက်သွယ်နိုင်ပါတယ်ရှင့်!"
    },
    net_conn2_t: {
        en: "telegram channel",
        my: "Telegram Channel"
    },
    net_conn2_d: {
        en: "check our official channels for updates, and news!",
        my: "သတင်းအချက်အလက်များနဲ့ အပ်ဒိတ်များကို ညီမတို့ရဲ့ တရားဝင်ချန်နယ်များမှာ စစ်ဆေးကြည့်နိုင်ပါတယ်ရှင့်!"
    },
    net_conn3_t: {
        en: "tiktok account",
        my: "TikTok အကောင့်"
    },
    net_conn3_d: {
        en: "we upload content and behind-the-scenes clips here, so you can peek at our daily operations!",
        my: "ဒီမှာ ညီမတို့ရဲ့ နေ့စဉ် လည်ပတ်မှုများနဲ့ နောက်ကွယ်မှ ဗီဒီယိုများကို တင်ပေးထားတာကြောင့် ကြည့်ရှုနိုင်ပါတယ်ရှင့်!"
    },
    net_conn_cta: {
        en: "say hi ➔",
        my: "နှုတ်ဆက်ရန် ➔"
    },
    net_find_title: {
        en: "let's stay connected",
        my: "အဆက်အသွယ်မပြတ်စေရအောင်"
    },
    net_find_desc: {
        en: "find our official channels and direct links below to get in touch quickly!",
        my: "အမြန်ဆက်သွယ်နိုင်ဖို့ ညီမတို့ရဲ့ တရားဝင်ချန်နယ်များနဲ့ လင့်ခ်များကို အောက်မှာ ရှာဖွေနိုင်ပါတယ်ရှင့်!"
    },
    net_hours: {
        en: "service hours: 4:00 AM – 9:00 PM (GMT +6:30)",
        my: "ဝန်ဆောင်မှုနာရီ - မနက် ၄:၀၀ မှ ည ၉:၀၀ အထိ (GMT +6:30)"
    },

    /* ── track/index.html ── */
    track_hero_title: {
        en: "trace your order ♡",
        my: "သင့်အော်ဒါကို ခြေရာခံကြည့်ရန် ♡"
    },
    track_hero_subtitle: {
        en: "please enter your tracking number ( ⸝⸝´ ᵕ `⸝⸝)",
        my: "ကျေးဇူးပြု၍ သင်၏ Tracking number ကို ရိုက်ထည့်ပေးပါရှင့် ( ⸝⸝´ ᵕ `⸝⸝)"
    },
    track_input_label: {
        en: "please insert your tracking code here!",
        my: "ကျေးဇူးပြုပြီး သင့်ရဲ့ Tracking Code ကို ဒီမှာ ထည့်ပေးပါနော်!"
    },
    track_input_placeholder: {
        en: "e.g., anty-xxx-xxx-xxxx",
        my: "ဥပမာ anty-xxx-xxx-xxxx"
    },
    track_search_action: {
        en: "search",
        my: "ရှာဖွေပါ"
    },
    track_step_placed: { en: "order placed", my: "အော်ဒါတင်ပြီးပါပြီ" },
    track_step_purchased: { en: "purchased", my: "ဝယ်ယူပြီးပါပြီ" },
    track_step_warehouse: { en: "arrived at warehouse", my: "ဂိုဒေါင်သို့ ရောက်ရှိ" },
    track_step_transit: { en: "in transit to myanmar", my: "မြန်မာနိုင်ငံသို့ ပို့ဆောင်နေဆဲ" },
    track_step_yangon: { en: "arrived in yangon", my: "ရန်ကုန်သို့ ရောက်ရှိပါပြီ" },
    track_step_outfordelivery: { en: "out for delivery", my: "ပို့ဆောင်ရန် ထွက်ခွာပါပြီ" },
    track_step_delivered: { en: "delivered", my: "ပို့ဆောင်ပြီးပါပြီ" },
    track_msg_empty: {
        en: "please enter a tracking identification sequence ♡",
        my: "ကျေးဇူးပြု၍ Tracking number ကို ဖြည့်စွက်ပေးပါဦးနော် ♡"
    },
    track_msg_wait: {
        en: "please wait ♡",
        my: "ခဏလေး စောင့်ဆိုင်းပေးပါရှင့် ♡"
    },
    track_msg_not_found: {
        en: "we cannot find your tracking code ( • ᴖ • ｡)",
        my: "ဤ Tracking code အား ရှာမတွေ့ပါရှင့် ( • ᴖ • ｡)"
    },
    track_msg_not_found_hint: {
        en: "are you sure it's correct?",
        my: "နံပါတ် မှန်ကန်မှု ရှိမရှိ ထပ်မံစစ်ဆေးပေးပါဦးနော်။"
    },
    track_msg_code_prefix: {
        en: "your tracking code is ♡ ",
        my: "သင်၏ Tracking code သည် ♡ "
    },
    track_msg_last_updated: {
        en: "last updated: ",
        my: "နောက်ဆုံး ပြင်ဆင်ချိန်: "
    },
    track_msg_recently: {
        en: "recently",
        my: "မကြာသေးမီက"
    },
    track_msg_at: {
        en: "at ",
        my: " "
    },
    track_msg_network_error: {
        en: "network connection issue. ",
        my: "ကွန်ရက်ချိတ်ဆက်မှု အဆင်မပြေဖြစ်နေပါသည်ရှင့်။ "
    },
    track_msg_network_hint: {
        en: "could not retrieve data securely.",
        my: "ဒေတာများကို စိတ်ချရအောင် ဆွဲယူ၍ မရနိုင်ဖြစ်နေသောကြောင့် ဖြစ်ပါသည်ရှင့်။"
    },
    track_msg_unavailable: {
        en: "unavailable ♡",
        my: "မရနိုင်သေးပါရှင့် ♡"
    },

    /* ── faq/index.html ── */
    faq_main_title: {
        en: "frequently asked questions",
        my: "မေးလေ့ရှိသော မေးခွန်းများ"
    },
    faq_main_subtitle: {
        en: "everything you might need to know (⁠˶ˆᗜˆ˵⁠)",
        my: "သင်လိုအပ်နိုင်မည့် အချက်အလက်များအားလုံး (⁠˶ˆᗜˆ˵⁠)"
    },
    faq_search_ph: {
        en: "search a question or keyword... ✦",
        my: "မေးခွန်း သို့မဟုတ် စကားလုံးဖြင့် ရှာဖွေပါ... ✦"
    },
    faq_expand_all: {
        en: "expand all",
        my: "အားလုံးဖွင့်မည်"
    },
    faq_collapse_all: {
        en: "collapse all",
        my: "အားလုံးပိတ်မည်"
    },
    faq_q1: {
        en: "what is your service?",
        my: "သင်တို့ဝန်ဆောင်မှုက ဘာလဲ?"
    },
    faq_a1: {
        en: 'our service is what most people call a "japan supplier" or "japan proxy" service. we help you buy items from japan and thailand, and ship them to you in myanmar. we help you buy items from thailand and china privately! we also provide a tracking dashboard to trace your order from the moment it leaves the overseas warehouse until it arrives at your doorstep in myanmar. ٩(ˊᗜˋ*)و ♡',
        my: 'ကျွန်မတို့၏ ဝန်ဆောင်မှုကို လူအများစုက "ဂျပန် Supplier" သို့မဟုတ် "ဂျပန် Proxy" ဝန်ဆောင်မှုလို့ ခေါ်ကြပါတယ်ရှင့်။ ကျွန်မတို့က သင့်အတွက် ဂျပန်နှင့် ထိုင်းနိုင်ငံမှ ပစ္စည်းများကို ဝယ်ယူပေးပြီး မြန်မာနိုင်ငံသို့ ပို့ဆောင်ပေးပါတယ်ရှင့်။ ထိုင်းနှင့် တရုတ်နိုင်ငံမှ ပစ္စည်းများကို ကိုယ်ပိုင်အနေနဲ့ ဝယ်ယူချင်ရင်လည်း ကျွန်မတို့က ကူညီပေးနိုင်ပါတယ်ရှင့်! အော်ဒါတင်ပြီးနောက် အော်ဒါသည် ပြည်ပဂိုဒေါင်မှ ထွက်ပြီး မြန်မာနိုင်ငံသို့ သင့်အိမ်တံခါးထိ ရောက်ရှိသည့်အထိ အော်ဒါခြေရာခံနိုင်မည့် Tracking Dashboard လည်း ကျွန်မတို့က ပံ့ပိုးပေးထားပါတယ်ရှင့်။ ٩(ˊᗜˋ*)و ♡'
    },
    faq_shipping: {
        en: "shipping & logistics ⊹ ࣪ ˖ ໒꒱",
        my: "ပို့ဆောင်ခြင်းနှင့် သယ်ယူပို့ဆောင်ရေး ⊹ ࣪ ˖ ໒꒱"
    },
    faq_q3: {
        en: "what is the waiting time?",
        my: "ဘယ်လောက်ကြာမလဲ?"
    },
    faq_a3: {
        en: "standard delivery usually takes 10–30 days depending on shop/seller, flight schedules, and transit time. pro tip: orders placed during the first week of the month typically arrive by the third or fourth week! the worst scenerio is that your order may take longer than expected due to unforeseen circumstances, but mostly by 7-10 days, but we will always keep you updated on the status of your order.",
        my: "ပုံမှန်ပို့ဆောင်ချိန်ကတော့ ၁၀ ရက်မှ ၃၀ ရက်အတွင်း ဖြစ်ပါတယ်။ ဒါဟာ ဆိုင်/ရောင်းသူ၊ လေယာဉ်အချိန်ဇယားနဲ့ သယ်ယူပို့ဆောင်ချိန်ပေါ်မူတည်ပါတယ်ရှင့်။ လစဉ် ပထမအပတ်အတွင်းမှာ တင်လိုက်ရင် အော်ဒါတွေကို အဲဒီလရဲ့ တတိယ သို့မဟုတ် စတုတ္ထအပတ်အတွင်း ရောက်ရှိနိုင်ပါတယ်ရှင့်။ မမျှော်လင့်ထားသလို ကြာနိုင်ပါတယ်၊ ဒါပေမဲ့ အများအားဖြင့် ၇ ရက်မှ ၁၀ ရက်အတွင်းပဲ ဖြစ်ပါတယ်ရှင့်။ သို့သော် ကျွန်မတို့က အော်ဒါအခြေအနေကို အမြဲတမ်း သတင်းပေးသွားမှာ ဖြစ်ပါတယ်ရှင့်။"
    },
    faq_q4: {
        en: "do you ship with air or sea freight?",
        my: "လေကြောင်းနဲ့ ပင်လယ်ပို့ဆောင်မှု လုပ်ပါသလား?"
    },
    faq_a4: {
        en: "we ship via air freight only. we do not offer sea freight shipping, sea freight can take up to 6 months to 1 year to arrive in myanmar, and we do not have the capacity to handle sea freight orders at this time.",
        my: "ကျွန်မတို့က လေကြောင်းပို့ဆောင်မှု (Air Freight) နဲ့ပဲ ပို့ဆောင်ပေးပါတယ်ရှင့်။ ပင်လယ်ပို့ဆောင်မှု (Sea Freight) ကိုတော့ မပေးပါဘူးရှင့်။ ပင်လယ်ပို့ဆောင်မှုက မြန်မာနိုင်ငံသို့ ရောက်ရှိရန် ၆ လမှ ၁ နှစ်အထိ ကြာနိုင်ပြီး၊ လက်ရှိအချိန်မှာ ကျွန်မတို့မှာ ပင်လယ်ပို့ဆောင်မှု အော်ဒါများကို ကိုင်တွယ်နိုင်စွမ်းမရှိသေးပါဘူးရှင့်။"
    },
    faq_q5: {
        en: "do you ship to other countries?",
        my: "အခြားနိုင်ငံများသို့လည်း ပို့ဆောင်ပေးပါသလား?"
    },
    faq_a5: {
        en: "we ship to other countries on a case-by-case basis. please contact us directly if you are interested in shipping to a country other than myanmar.",
        my: "ကျွန်မတို့က အခြားနိုင်ငံများသို့လည်း အခြေအနေအလိုက် ပို့ဆောင်ပေးပါတယ်ရှင့်။ မြန်မာနိုင်ငံအပြင် အခြားနိုင်ငံသို့ ပို့ဆောင်မှုစိတ်ဝင်စားပါက ကျွန်မတို့ကို တိုက်ရိုက် ဆက်သွယ်ပေးပါဦးနော်ရှင့်။"
    },
    faq_q6: {
        en: "what delivery services do you use for myanmar shipping?",
        my: "မြန်မာနိုင်ငံသို့ ပို့ဆောင်မှုအတွက် ဘယ်လို Delivery Service တွေကို သုံးပါသလဲ?"
    },
    faq_a6: {
        en: "we mostly use SAFE delivery & Wepozt delivery service for our shipping. For rural areas, we use MGL delivery service. We do not use Royal express due to bad experiences with them in the past.",
        my: "ကျွန်မတို့က မြန်မာနိုင်ငံသို့ ပို့ဆောင်မှုအတွက် SAFE delivery နဲ့ Wepozt delivery service တွေကို အများအားဖြင့် သုံးပါတယ်ရှင့်။ ကျေးလက်ဒေသများအတွက်တော့ MGL delivery service ကို သုံးပါတယ်ရှင့်။ Royal express ကိုတော့ ယခင်က အတွေ့အကြုံ မကောင်းခဲ့တာကြောင့် မသုံးပါဘူးရှင့်။"
    },
    faq_q7: {
        en: "can i pick up my order in person?",
        my: "အော်ဒါကို ကိုယ်တိုင် လာယူနိုင်ပါသလား?"
    },
    faq_a7: {
        en: "yes! you can pick up your order in person in yangon.",
        my: "ဟုတ်ကဲ့ပါရှင့်! ရန်ကုန်မြို့မှာ ကိုယ်တိုင် လာရောက်ထုတ်ယူနိုင်ပါတယ်နော်။"
    },
    faq_address_text: {
        en: "St John's catholic church, South Entrance of Shwedagon pagoda, Sat twe Yay Bus station, Payar gyi Ward, Dagon township, Yangon",
        my: "စိန့်ဂျွန်ခရစ်ယာန်ဘုရားကျောင်း ရွှေတိဂုံစေတီတော် တောင်ဘက် ဘုရားကြီးရပ်ကွက် ဒဂုံမြို့နယ် ရန်ကုန်တိုင်းဒေသကြီး"
    },
    faq_general: {
        en: "order inquiries ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧",
        my: "အော်ဒါနှင့်ပတ်သက်သော မေးမြန်းမှုများ"
    },
    faq_q2: {
        en: "do you offer services from other japanese website that is not mercari?",
        my: "mercari အပြင် အခြားဂျပန်ဝဘ်ဆိုက်များမှ ဝန်ဆောင်မှုများကိုလည်း ပေးပါသလား?"
    },
    faq_a2: {
        en: "yes, we do you can place an order with your desire link!",
        my: "mercari အပြင် အခြားဂျပန်ဝဘ်ဆိုက်များမှ ဝန်ဆောင်မှုများကိုလည်း ပေးပါတယ်ရှင့်။ သင်လိုချင်သော လင့်ခ်နဲ့ အော်ဒါတင်နိုင်ပါတယ်ရှင့်!"
    },
    faq_q8: {
        en: "do you do services for thailand and china?",
        my: "ထိုင်းနှင့် တရုတ်နိုင်ငံများအတွက်လည်း ဝန်ဆောင်မှုများကို ပေးပါသလား?"
    },
    faq_a8: {
        en: "yes, we do! we can help you buy items from thailand and china privately! please come to our DMS to inquire.",
        my: "ဟုတ်ပါတယ်ရှင့်! ကျွန်မတို့က သင့်အတွက် ထိုင်းနှင့် တရုတ်နိုင်ငံမှ ပစ္စည်းများကို ကိုယ်ပိုင်အနေနဲ့ ဝယ်ယူပေးနိုင်ပါတယ်ရှင့်!"
    },
    faq_q9: {
        en: "do you do pre-orders for items that are not yet released?",
        my: "မထွက်သေးသော Pre-order ပစ္စည်းများကိုလည်း လက်ခံပေးပါသလား?"
    },
    faq_a9: {
        en: "yes we do! simply paste the link of the item in the order page normally.",
        my: "ဟုတ်ပါတယ်ရှင့်! အော်ဒါတင်သည့်နေရာမှာ ပစ္စည်းလင့်ခ်ကို ပုံမှန်အတိုင်း ကူးထည့်ပေးရုံပါပဲရှင့်။"
    },
    faq_q10: {
        en: "do you do mercari auctions , yahoo auctions?",
        my: "mercari auctions များနှင့် yahoo auctions များကိုလည်း လက်ခံပေးပါသလား?"
    },
    faq_a10: {
        en: "yes we do! one increment is normally 100 yen. please state your budget and we will try our best to bid for you!",
        my: "ဟုတ်ပါတယ်ရှင့်! တစ်ကြိမ်တိုးနှုန်းကတော့ ပုံမှန် ၁၀၀ ယန်းပဲဖြစ်ပါတယ်ရှင့်။ သင့်ရဲ့ ဘတ်ဂျက်ကို ပြောပြပေးရုံနဲ့ ကျွန်မတို့က အမြန်ဆုံး လေလံဆွဲပေးသွားပါမယ်ရှင့်!"
    },
    faq_aboutus: {
        en: "about our business (˶˃ ᵕ ˂˶) .ᐟ.ᐟ",
        my: "ကျွန်မတို့၏ လုပ်ငန်းအကြောင်း"
    },
    faq_q12: {
        en: "where are you located?",
        my: "သင်တို့ရဲ့နေရာက ဘယ်မှာလဲ?"
    },
    faq_a12: {
        en: "we are located in dagon township, yangon, myanmar.",
        my: "ကျွန်မတို့က ရန်ကုန်မြို့၊ ဒဂုံမြို့နယ်၊ မြန်မာနိုင်ငံမှာ တည်ရှိပါတယ်ရှင့်။"
    },
    faq_q13: {
        en: "do you sell instock items?",
        my: "သင်တို့က Instock ပစ္စည်းများကိုလည်း ရောင်းချပါသလား?"
    },
    faq_a13: {
        en: "we do not sell instock items. we only provide a proxy service to help you buy items from japan, thailand, and china. however, we sell project sekai instock items on our telegram page @projectsekaimyanmar.",
        my: "ကျွန်မတို့က Instock ပစ္စည်းများကို မရောင်းချပါဘူးရှင့်။ ကျွန်မတို့က ဂျပန်၊ ထိုင်းနဲ့ တရုတ်နိုင်ငံမှ ပစ္စည်းများကို ဝယ်ယူပေးရန် Proxy Service ပဲ ပံ့ပိုးပေးပါတယ်ရှင့်။ သို့သော် ကျွန်မတို့က Project Sekai Instock ပစ္စည်းများကို ကျွန်မတို့ရဲ့ Telegram စာမျက်နှာ @projectsekaimyanmar မှာ ရောင်းချပါတယ်ရှင့်။"
    },
    faq_q14: {
        en: "where is the projectsekai page!?",
        my: "Project Sekai စာမျက်နှာက ဘယ်မှာလဲ?"
    },
    faq_a14: {
        en: "the projectsekai page is on our telegram channel @projectsekaimyanmar. please join us there for instock items and updates!",
        my: "Project Sekai စာမျက်နှာက ကျွန်မတို့ရဲ့ Telegram Channel @projectsekaimyanmar မှာ ရှိပါတယ်ရှင့်။ Instock ပစ္စည်းများနဲ့ အပ်ဒိတ်များအတွက် အဲဒီမှာ လာပါဦးနော်ရှင့်!"
    },
    faq_payment: {
        en: "payment methods ₊˚⊹♡",
        my: "ငွေပေးချေမှုနည်းလမ်းများ"
    },
    faq_q15: {
        en: "what payment methods do you accept?",
        my: "သင်တို့က ဘယ်လို ငွေပေးချေမှုနည်းလမ်းတွေကို လက်ခံပါသလဲ?"
    },
    faq_a15: {
        en: "we accept bank transfer, wave pay, and kbz pay, uab pay, and aya pay.",
        my: "ကျွန်မတို့က ဘဏ်လွှဲ၊ Wave Pay, KBZ Pay, UAB Pay နဲ့ AYA Pay တို့ကို လက်ခံပါတယ်ရှင့်။"
    },
    faq_q16: {
        en: "do you accept cash on delivery?",
        my: "သင်တို့က Cash on Delivery ကိုလည်း လက်ခံပါသလား?"
    },
    faq_a16: {
        en: "we only accept cash on delivery only for orders less than ¥1000.",
        my: "ကျွန်မတို့က Cash on Delivery ကို ¥1000 ထက်နည်းသော အော်ဒါများအတွက်သာ လက်ခံပါတယ်ရှင့်။"
    },
    faq_q17: {
        en: "do you aceept half payment?",
        my: "သင်တို့က Half Payment ကိုလည်း လက်ခံပါသလား?"
    },
    faq_a17: {
        en: "yes, we do accept halfpayment for less than ¥2000 orders.",
        my: "ဟုတ်ပါတယ်ရှင့်! ကျွန်မတို့က ¥2000 ထက်နည်းသော အော်ဒါများအတွက် Half Payment ကိုလည်း လက်ခံပါတယ်ရှင့်။"
    },
    faq_cancel: {
        en: "cancellation policy",
        my: "အော်ဒါပယ်ဖျက်ခြင်း မူဝါဒ"
    },
    faq_q18: {
        en: "where can i see the refund policy?",
        my: "ပြန်အမ်းငွေ မူဝါဒကို ဘယ်မှာ ကြည့်နိုင်မလဲ?"
    },
    faq_a18: {
        en: "you can see the refund policy in the order>refund page.",
        my: "အော်ဒါပြန်အမ်းငွေ မူဝါဒကို order > refund စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်ရှင့်။"
    },
    faq_q19: {
        en: "can i keep my items in storage?",
        my: "ကျွန်မတို့ရဲ့ ပစ္စည်းတွေကို သိုလှောင်ထားနိုင်ပါသလား?"
    },
    faq_a19: {
        en: "we only offer storage for a maximum of 7 days in yangon, we do not do storage in thailand or japan.",
        my: "ကျွန်မတို့က ရန်ကုန်မြို့မှာ အများဆုံး ၇ ရက်အထိ သိုလှောင်မှုကိုသာ ပံ့ပိုးပေးပါတယ်ရှင့်။ ထိုင်းနဲ့ ဂျပန်မှာတော့ သိုလှောင်မှုကို မပံ့ပိုးပါဘူးရှင့်။"
    },
    faq_q21: {
        en: "can i calculate my shipping fees before checkout?",
        my: "ငွေမရှင်းမီ ပို့ဆောင်ခကို ကြိုတင်တွက်ချက်နိုင်ပါသလား?"
    },
    faq_a21: {
        en: "yes, you can calculate your shipping fees before checkout in the shipping page.",
        my: "ဟုတ်ပါတယ်ရှင့်! ငွေမရှင်းမီ ပို့ဆောင်ခကို ပို့ဆောင်မှု စာမျက်နှာမှာ ကြိုတင်တွက်ချက်နိုင်ပါတယ်ရှင့်။"
    },
    faq_q20: {
        en: "do you do public blacklist?",
        my: "သင်တို့က Public Blacklist ကိုလည်း လုပ်ပါသလား?"
    },
    faq_a20: {
        en: "we do not publish information if you get blacklisted/banned from our services, but there is a limit. if you get blacklisted/banned from our services, we will not be able to provide our services to you anymore.",
        my: "ကျွန်မတို့က သင်တို့ကို ကျွန်မတို့ဝန်ဆောင်မှုများမှ Blacklist/Ban လုပ်ထားပါက အချက်အလက်များကို မထုတ်ဖော်ပါဘူးရှင့်။ သို့သော် အကန့်အသတ်ရှိပါတယ်။ သင်တို့ကို ကျွန်မတို့ဝန်ဆောင်မှုများမှ Blacklist/Ban လုပ်ထားပါက ကျွန်မတို့က သင့်အတွက် ဝန်ဆောင်မှုများကို ပံ့ပိုးပေးနိုင်မှာ မဟုတ်တော့ပါဘူးရှင့်။"
    },
    faq_cta_text: {
        en: "if you have any questions, please contact our telegram or other contact information listed on the contact page.",
        my: "မေးခွန်းများရှိပါက ကျွန်မတို့ရဲ့ Telegram သို့မဟုတ် အဆက်အသွယ် စာမျက်နှာမှာ ဖော်ပြထားသော အခြားအဆက်အသွယ်များကို ဆက်သွယ်ပေးပါဦးနော်ရှင့်။"
    },
    faq_cta_btn: {
        en: "contact us",
        my: "ဆက်သွယ်ရန်"
    },

    /* ── shipping calculator page ── */
    shipping_return_link: {
        en: "← return to order selections.",
        my: "← အော်ဒါရွေးချယ်မှုဆီ ပြန်သွားရန်။"
    },
    shipping_main_title: {
        en: "shipping calculator",
        my: "ပို့ဆောင်ခ တွက်ချက်စက်"
    },
    shipping_main_subtitle: {
        en: "transparent international weight-based billing (˶ᵔ ᵕ ᵔ˶)",
        my: "အလေးချိန်အလိုက် ပွင့်လင်းမြင်သာစွာ တွက်ချက်နိုင်သော စနစ် (˶ᵔ ᵕ ᵔ˶)"
    },
    shipping_last_update_prefix: {
        en: "last update: ",
        my: "နောက်ဆုံး အပ်ဒိတ်: "
    },
    shipping_select_country_header: {
        en: "♡ select a country.",
        my: "♡ နိုင်ငံ ရွေးချယ်ပေးပါရှင့်။"
    },
    shipping_country_jp: { en: "japan", my: "ဂျပန်" },
    shipping_country_th: { en: "thailand", my: "ထိုင်း" },
    shipping_select_goods_header: {
        en: "♡ select the type of goods.",
        my: "♡ ပစ္စည်းအမျိုးအစားကို ရွေးချယ်ပေးပါရှင့်။"
    },
    shipping_clear_btn: {
        en: "clear all selections",
        my: "ရွေးချယ်ထားသည်များအားလုံး ဖျက်မည်"
    },
    shipping_summary_title: {
        en: "♡ your summary",
        my: "♡ သင့်၏ပြေစာ"
    },
    shipping_summary_base_label: {
        en: "base shipping fee",
        my: "အခြေခံ ပို့ဆောင်ခ"
    },
    shipping_summary_total_label: {
        en: "total shipping costs:",
        my: "စုစုပေါင်း ကျသင့်ငွေ:"
    },
    shipping_pending_quote: {
        en: "pending quote",
        my: "စျေးနှုန်း စိစစ်ဆဲ"
    },
    shipping_price_each_suffix: {
        en: " mmk each",
        my: " တစ်ခုစီအတွက် ကျပ်"
    },
    shipping_pending_quote_breakdown: {
        en: "Pending Quote",
        my: "စျေးနှုန်း စိစစ်ဆဲ"
    },
    shipping_alert_no_items: {
        en: "Please select at least one item to manifest your order.",
        my: "အော်ဒါတင်သွင်းနိုင်ရန် ကျေးဇူးပြု၍ အနည်းဆုံး ပစ္စည်းတစ်ခု ရွေးချယ်ပေးပါရှင့်။"
    },
    rate_notice_title: {
        en: "♡ Standard Cargo Rates & Transparency",
        my: "♡ ပုံမှန် ကုန်ကျစရိတ်နှင့် ပွင့်လင်းမြင်သာမှုဆိုင်ရာ အသိပေးချက်"
    },
    rate_notice_desc: {
        en: "Standard Cargo Rate: <strong>1 kg = 99,000 MMK</strong> (based on standard ¥4000 cargo fee rates).<br>A flat <strong>3,000 MMK handling & local packaging fee</strong> applies per parcel batch.",
        my: "ပုံမှန် ကုန်ကျစရိတ်နှုန်းထား: <strong>၁ ကီလိုဂရမ် = ၉၉,၀၀၀ ကျပ်</strong> (၄၀၀၀ ယန်း ကုန်ကျစရိတ်နှုန်းထားအပေါ် မူတည်ပါသည်။)<br>ပက်ကေ့ခ်ျတစ်ခုလျှင် ဝန်ဆောင်ခနှင့် ထုပ်ပိုးခ <strong>၃,၀၀၀ ကျပ်</strong> အကျုံးဝင်ပါသည်။"
    },
    warning_title: {
        en: "Please Be Mindful of Your Order Weight!",
        my: "မှာယူမည့် ပစ္စည်းအလေးချိန်ကို သတိပြုပေးပါရန်!"
    },
    warning_desc: {
        en: "Heavy, bulky, or multi-item orders (such as large plushies, books, or figures) can increase overall shipping weight quickly. Please check your estimated parcel weight carefully to avoid unexpected shipping costs upon arrival!",
        my: "အရုပ်ကြီးများ၊ စာအုပ်များ၊ သို့မဟုတ် ပစ္စည်းများစွာ စုပေါင်းမှာယူခြင်းကဲ့သို့သော အလေးချိန်များပြားသည့် ပစ္စည်းများသည် အလေးချိန်ကို လျင်မြန်စွာ တက်စေနိုင်ပါသည်။ ပစ္စည်းရောက်ရှိလာချိန်တွင် မမျှော်လင့်ထားသော ပို့ဆောင်ခများ မဖြစ်ပေါ်စေရန် ခန့်မှန်းအလေးချိန်ကို သေချာစွာ စစ်ဆေးပေးပါရန် မေတ္တာရပ်ခံအပ်ပါတယ်ရှင့်!"
    },
    unit_grams: { en: "Grams (g)", my: "ဂရမ် (g)" },
    unit_kilograms: { en: "Kilograms (kg)", my: "ကီလိုဂရမ် (kg)" },
    enter_weight_label: {
        en: "Enter Parcel / Item Weight:",
        my: "ပက်ကေ့ခ်ျ / ပစ္စည်း အလေးချိန် ထည့်ပါ:"
    },
    summary_weight_label: {
        en: "Calculated Weight",
        my: "တွက်ချက်ပြီး အလေးချိန်"
    },
    summary_air_freight_label: {
        en: "International Cargo Fee",
        my: "နိုင်ငံတကာ လေကြောင်း ကုန်စည်ပို့ဆောင်ခ"
    },
    summary_handling_label: {
        en: "Handling & Packaging Fee",
        my: "ဝန်ဆောင်ခနှင့် ထုပ်ပိုးခ"
    },
    banner_custom_title: {
        en: "♡ oversized & heavy items notice",
        my: "♡ အရွယ်အစားကြီး သို့မဟုတ် အလေးချိန်များသော ပစ္စည်းများအတွက် အသိပေးချက်"
    },
    banner_custom_desc: {
        en: "if your item is larger or heavier than our standard catalog dimensions, standard rates won't apply. we will issue a custom price quote specifically for your package upon inquiry!",
        my: "မှာယူလိုသော ပစ္စည်းသည် စံသတ်မှတ်ထားသော အရွယ်အစား သို့မဟုတ် အလေးချိန်ထက် ပိုမိုကြီးမားပါက ပုံမှန်နှုန်းထားများ အကျုံးဝင်မည် မဟုတ်ပါရှင့်။ မေးမြန်းစုံစမ်းပေးပါက သီးသန့် စျေးနှုန်းတစ်ခု (Custom Price Quote) တွက်ချက်ပေးသွားပါမည်နော်!"
    },
    banner_cargo_title: {
        en: "♡ standard rates & transit speed",
        my: "♡ ပို့ဆောင်ခ နှုန်းထားများနှင့် စောင့်ဆိုင်းချိန်"
    },
    banner_cargo_desc: {
        en: "our rates reflect international cargo weight tiers and carrier handling fees. while shipping fees are fixed by cargo logistics, our processing and transit waiting times remain fast and reliable (˶ᵔ ᵕ ᵔ˶).",
        my: "စျေးနှုန်းများသည် ပြည်ပ ကုန်ပစ္စည်း ပို့ဆောင်ခ အလေးချိန် နှုန်းထားများနှင့် ကိုင်တွယ်ခများပေါ် မူတည်ပြီး သတ်မှတ်ထားခြင်း ဖြစ်ပါတယ်ရှင့်။ ကုန်ပို့ဆောင်ခများမှာ ပုံသေဖြစ်သော်လည်း ညီမတို့၏ စောင့်ဆိုင်းချိန်နှင့် ပို့ဆောင်ပေးမှု အရှိန်မှာ အမြဲတမ်း မြန်ဆန်စိတ်ချရပါတယ်နော် (˶ᵔ ᵕ ᵔ˶)။"
    },

    /* ── about/index.html ── */
    about_title: {
        en: "our story (˶ᵔ ᵕ ᵔ˶)",
        my: "ကျွန်ုပ်တို့၏ ဇာတ်လမ်းလေး (˶ᵔ ᵕ ᵔ˶)"
    },
    about_origins_heading: {
        en: "♡ the origins",
        my: "♡ စတင်ဖြစ်ပေါ်လာပုံ"
    },
    about_origins_p1: {
        en: "<em>all night thinking of you</em> named after the classic 2014 vocaloid song by TOKOTOKO, was originally conceived as personal project for just a few friends. it was created for the moments when distance feels a little too wide, and the things we want feel just a little too far out of reach.",
        my: "<em>all night thinking of you</em> ဆိုတဲ့ အမည်လေးကတော့ TOKOTOKO ရဲ့ ၂၀၁၄ နာမည်ကြီး Vocaloid သီချင်းလေးကို အစွဲပြုပြီး ပေးထားတာပါရှင့်။ အစပိုင်းတွင် သူငယ်ချင်းအနည်းငယ်အတွက်သာ ရည်ရွယ်ပြီး ကိုယ်ပိုင်ပရောဂျက်အဖြစ် စတင်ခဲ့ခြင်း ဖြစ်ပါသည်။ အကွာအဝေးတစ်ခုက အရမ်းကျယ်ပြောလွန်းနေသည်ဟု ခံစားရသည့် အခိုက်အတန့်များနှင့် ကိုယ်လိုချင်သော အရာလေးများက လက်လှမ်းမီရန် ဝေးကွာလွန်းနေချိန်မျိုးအတွက် ဖန်တီးခဲ့ခြင်း ဖြစ်ပါတယ်ရှင့်။"
    },
    about_origins_p2: {
        en: "we wanted to create a safe, aesthetic space in myanmar where you can effortlessly get your hands on the items you've been dreaming about from japan and thailand.",
        my: "မြန်မာနိုင်ငံတွင်ရှိသော သူများအတွက် ဂျပန်နှင့် ထိုင်းနိုင်ငံမှ ကိုယ်တမ်းတနေရသည့် အိပ်မက်ပစ္စည်းလေးများကို ဘာအလုပ်ရှုပ်မှုမှမရှိဘဲ လွယ်လွယ်ကူကူ လက်ဝယ်ပိုင်ဆိုင်နိုင်မည့်၊ စိတ်ချရပြီး သာယာစိုပြေသော ဝယ်ယူမှုနေရာလေးတစ်ခု ဖန်တီးပေးချင်ခဲ့တာ ဖြစ်ပါတယ်ရှင့်။"
    },
    about_origins_p3: {
        en: "checkout TOKOTOKO's all night thinking of you!",
        my: "TOKOTOKO ရဲ့ all night thinking of you သီချင်းလေးကိုလည်း နားထောင်ကြည့်ပေးပါဦးနော်!"
    },
    about_philosophy_heading: {
        en: "♡ our philosophy",
        my: "♡ ကျွန်ုပ်တို့၏ ခံယူချက်"
    },
    about_philosophy_p1: {
        en: "we don't just see this as logistics. we see it as handling little pieces of joy, and every item is treated with love no matter how small it is..",
        my: "ကျွန်ုပ်တို့က ဒါကို ပစ္စည်းသယ်ယူပို့ဆောင်ရေး (Logistics) သက်သက်တင်ဟု မမြင်ပါဘူးရှင့်။ ပျော်ရွှင်မှု အစိတ်အပိုင်းသေးသေးလေးတွေကို ကိုင်တွယ်ပေးနေရတာလို့ ခံယူထားပြီး၊ ဘယ်လောက်ပဲ သေးငယ်တဲ့ ပစ္စည်းဖြစ်ပါစေ မေတ္တာအပြည့်နဲ့ သေသေချာချာ တန်ဖိုးထား ဂရုစိုက်ပေးပါတယ်ရှင့်။"
    },
    about_philosophy_p2: {
        en: "as a student-run service, we promise transparent pricing, gentle communication, and a service that feels less like a transaction and more like a favor from a friend.",
        my: "ကျောင်းသားများ ကိုယ်တိုင်ဦးစီးလုပ်ကိုင်နေသည့် ဝန်ဆောင်မှုမို့လို့၊ စျေးနှုန်းကို ပွင့်လင်းမြင်သာမှုရှိရှိ၊ စကားပြောဆိုမှုကိုလည်း အေးအေးချမ်းချမ်း ယဉ်ယဉ်ကျေးကျေးနဲ့ ဆောင်ရွက်ပေးမည့်အပြင်၊ စီးပွားရေးဆန်ဆန် အရောင်းအဝယ်တစ်ခုလိုမျိုး မဟုတ်ဘဲ သူငယ်ချင်းတစ်ယောက်က ကူညီပေးသည့် ခံစားချက်မျိုး ရရှိစေရပါမယ်လို့ ကတိပေးပါတယ်ရှင့်။"
    },
    about_checkout_heading: {
        en: "♡ check these out",
        my: "♡ ဒါလေးတွေလည်း ဝင်ကြည့်ဦးနော်"
    },
    about_contact_name: { en: "❤︎ contact us", my: "❤︎ ဆက်သွယ်ရန်" },
    about_contact_desc: {
        en: "have a question? we'd love to hear from you.",
        my: "မေးစရာရှိတာလေးများရှိရင် လှမ်းပြောပါဦးနော်၊ အမြဲတမ်း ကြိုဆိုလျက်ရှိပါတယ်ရှင့်။"
    },
    about_faq_name: { en: "❤︎ frequently asked questions", my: "❤︎ မေးလေ့ရှိသော မေးခွန်းများ" },
    about_faq_desc: {
        en: "find answers to common inquiries.",
        my: "အမေးများသော အချက်အလက်များအတွက် အဖြေများကို ရှာဖွေကြည့်ရှုလိုက်ပါ။"
    },

    /* ── terms, refund & tutorials ── */
    terms_back_link: { en: "← back to order", my: "← အော်ဒါတင်သည့်နေရာဆီ ပြန်သွားမည်" },
    terms_title: { en: "terms of service", my: "ဝန်ဆောင်မှု စည်းကမ်းချက်များ" },
    terms_subtitle: {
        en: "please read our terms of service carefully before using our website or services.",
        my: "ကျွန်ုပ်တို့၏ ဝဘ်ဆိုက် သို့မဟုတ် ဝန်ဆောင်မှုများကို အသုံးမပြုမီ စည်းကမ်းချက်များကို သေသေချာချာ ဖတ်ရှုပေးပါရှင့်။"
    },
    refund_back_link: { en: "← back to order", my: "← အော်ဒါတင်သည့်နေရာဆီ ပြန်သွားမည်" },
    refund_title: { en: "refund policy", my: "ပြန်အမ်းငွေ မူဝါဒ" },
    refund_subtitle: {
        en: "returns, cancellations, and service agreement framework",
        my: "ပစ္စည်းပြန်ပေးခြင်း၊ ပယ်ဖျက်ခြင်းနှင့် ဝန်ဆောင်မှုသဘောတူညီချက် မူဘောင်များ"
    },
    tutorial_title: {
        en: "UNDER CONSTRUCTION ⸜(｡˃ ᵕ ˂ )⸝♡",
        my: "UNDER CONSTRUCTION ⸜(｡˃ ᵕ ˂ )⸝♡"
    },
    tutorial_subtitle: {
        en: "This page is currently unfinished. We will announce on our channel when the new videos are up, but for now, you can check out our previous tutorials on our TikTok: @allnightthinkingofyou.",
        my: "ဒီစာမျက်နှာကတော့ ပြင်ဆင်လို့ အပြီးမသတ်ရသေးပါဘူးရှင့်။ ဗီဒီယိုအသစ်တွေတင်ပေးမယ့်အချိန်ကို ညီမတို့ရဲ့ Channel မှာ ပြန်လည်ကြေညာပေးသွားမှာ ဖြစ်ပါတယ်ရှင့်။ လောလောဆယ်မှာတော့ ညီမတို့ရဲ့ TikTok အကောင့်ဖြစ်တဲ့ @allnightthinkingofyou မှာ အရင်တင်ထားတဲ့ Tutorial အဟောင်းတွေကို ဝင်ရောက်ကြည့်ရှုနိုင်ပါတယ်နော်။"
    },

    /* ── authentication (login & sign up) ── */
    auth_main_title: { en: "welcome back!", my: "ပြန်လည်ကြိုဆိုပါတယ်ရှင်! ♡" },
    auth_subtitle: {
        en: "sign in to manage your orders & saved items (˶ᵔ ᵕ ᵔ˶)",
        my: "အမှာစာလေးတွေနဲ့ သိမ်းထားတဲ့ ပစ္စည်းလေးတွေကို ကြည့်ဖို့ အကောင့်ဝင်ပေးပါနော် (˶ᵔ ᵕ ᵔ˶)"
    },
    tab_login: { en: "log in", my: "အကောင့်ဝင်ရန်" },
    tab_signup: { en: "create account", my: "အကောင့်ဖွင့်ရန်" },
    login_main_title: { en: "welcome back!", my: "ပြန်လည်ကြိုဆိုပါတယ်ရှင်!" },
    login_subtitle: {
        en: "log in to view your orders and saved items",
        my: "အမှာစာလေးတွေနဲ့ သိမ်းထားတဲ့ ပစ္စည်းလေးတွေကို ကြည့်ဖို့ အကောင့်ဝင်ပေးပါနော်"
    },
    login_card_title: {
        en: "if you forgot your account information, please message us directly, and we will reset it for you.",
        my: "အကောင့်အချက်အလက်တွေ မေ့သွားရင် ပြန်ပြင်ပေးဖို့အတွက် တိုက်ရိုက် စာပို့ပေးပါနော်ရှင်။"
    },
    login_email_label: { en: "your email address", my: "အီးမေးလ် လိပ်စာ" },
    login_email_placeholder: { en: "yourname@domain.com", my: "yourname@domain.com" },
    login_password_label: { en: "your password", my: "စကားဝှက်" },
    login_password_placeholder: { en: "••••••••", my: "••••••••" },
    login_submit_action: { en: "log in ♡", my: "အကောင့်ဝင်မယ် ♡" },
    login_authenticating: { en: "logging in... ♡", my: "အကောင့်ဝင်နေပါတယ်ရှင်... ♡" },
    login_success: { en: "Welcome back! ♡", my: "ပြန်လည်ကြိုဆိုပါတယ်ရှင်! ♡" },
    login_no_account: { en: "don't have an account?", my: "အကောင့် မရှိသေးဘူးလားရှင်။" },
    login_need_account: { en: "Don't have an account?", my: "အကောင့် မရှိသေးဘူးလားရှင်။" },
    login_signup_here: { en: "sign up here!", my: "ဒီမှာ အကောင့်ဖွင့်ပါနော်!" },
    signup_main_title: { en: "create account", my: "အကောင့်အသစ်ဖွင့်မယ်" },
    signup_subtitle: {
        en: "join us to save your favorite items & track orders easily (˶ᵔ ᵕ ᵔ˶)",
        my: "စိတ်ကြိုက်ပစ္စည်းလေးတွေ သိမ်းထားပြီး အမှာစာ စစ်ဆေးရလွယ်အောင် အကောင့်လေး ဖွင့်ထားရအောင်နော် (˶ᵔ ᵕ ᵔ˶)"
    },
    signup_name_label: { en: "full name", my: "အမည်အပြည့်အစုံ" },
    signup_name_placeholder: { en: "Your Name", my: "သင့်အမည်" },
    signup_email_label: { en: "email address", my: "အီးမေးလ် လိပ်စာ" },
    signup_email_placeholder: { en: "your-email@example.com", my: "your-email@example.com" },
    signup_password_label: { en: "password", my: "စကားဝှက်" },
    signup_password_placeholder: { en: "••••••••", my: "••••••••" },
    signup_confirm_password_label: { en: "confirm password", my: "စကားဝှက် အတည်ပြုပါ" },
    signup_submit_action: { en: "create account ♡", my: "အကောင့်ဖွင့်မယ် ♡" },
    signup_creating: { en: "creating account... ♡", my: "အကောင့်ဖွင့်ပေးနေပါတယ်ရှင်... ♡" },
    signup_already_account: { en: "Already have an account?", my: "အကောင့် ရှိပြီးသားလားရှင်။" },
    signup_login_here: { en: "log in here", my: "ဒီမှာ အကောင့်ဝင်ပါနော်" },
    signup_password_mismatch: { en: "Passwords do not match!", my: "စကားဝှက် နှစ်ခု မတူပါဘူးရှင်!" },
    signup_success: { en: "Account created successfully! ♡", my: "အကောင့် အောင်မြင်စွာ ဖွင့်ပြီးပါပြီရှင်! ♡" },
    signup_notice_title: { en: "Check Your Email ♡", my: "အီးမေးလ် စစ်ဆေးပေးပါ ♡" },
    signup_notice_msg: {
        en: "We sent a confirmation link to your inbox. Please click the link to verify your account and complete registration.",
        my: "အကောင့်အတည်ပြုရန် လင့်ခ်ကို သင့် အီးမေးလ်သို့ ပို့ပေးထားပါသည်။ အကောင့်ဖွင့်ခြင်း ပြီးမြောက်ရန် လင့်ခ်ကို နှိပ်ပါရှင့်။"
    },
    signup_notice_spam: {
        en: "Can't find it? Please check your Spam or Junk folder! (˶ᵔ ᵕ ᵔ˶)",
        my: "ရှာမတွေ့ဘူးလားရှင့်? Spam သို့မဟုတ် Junk folder ထဲမှာ တစ်ချက် စစ်ကြည့်ပေးပါဦးနော်! (˶ᵔ ᵕ ᵔ˶)"
    },
    signup_notice_contact: {
        en: "Still didn't get it? Contact us and we'll help you out.",
        my: "မေးလ် မရောက်သေးပါက ညီမတို့ဆီ ဆက်သွယ်ပေးပါနော်၊ ကူညီပေးပါမယ်ရှင့်။"
    },

      home_link_order_title: {
        en: "ready to order?",
        my: "မှာယူဖို့ အဆင်သင့်လား?"
    },

        home_link_order_desc: {
        en: "we are so excited to help you get your hands on the items you've been dreaming about!",
        my: "သင်တို့ရဲ့ အိပ်မက်ပစ္စည်းလေးတွေကို လက်ဝယ်ရနိုင်ဖို့ ကျွန်မတို့က အရမ်း စိတ်လှုပ်ရှားနေပါတယ်ရှင့်!"
    },


    /* ── wish tree & customer reviews ── */
    wishtree_badge: {
        en: "✿ gratitude & holiday wish tree ✿",
        my: "✿ ကျေးဇူးတင်လွှာနှင့် ဆုတောင်းသစ်ပင်လေး ✿"
    },
    wishtree_title: {
        en: "hang a wish on our tree ♡",
        my: "သစ်ပင်လေးမှာ ဆုတောင်းလေး ချိတ်ဆွဲလိုက်ပါ ♡"
    },
    wishtree_sub: {
        en: "choose to hang a custom ornament on the branches or leave a picture present under the tree",
        my: "သစ်ကိုင်းလေးပေါ်မှာ အလှဆင်ပစ္စည်းလေး ချိတ်ဆွဲမလား၊ သစ်ပင်အောက်မှာ အမှတ်တရဓာတ်ပုံ လက်ဆောင်လေး ထားခဲ့မလား ရွေးချယ်နိုင်ပါတယ်ရှင့်"
    },
    wishtree_add_btn: {
        en: "+ add to wish tree ♡",
        my: "+ ဆုတောင်းသစ်ပင်မှာ ထည့်မည် ♡"
    },
    reviews_badge: {
        en: "✿ parcel scrapbook • yangon & beyond ✿",
        my: "✿ ပါဆယ် အမှတ်တရစာအုပ်လေး • ရန်ကုန်နှင့် အခြားမြို့များ ✿"
    },
    reviews_title: {
        en: "customer reviews",
        my: "ဝယ်ယူသူများ၏ အကြံပြုချက်များ"
    },
    reviews_sub: {
        en: "unboxing snapshots & cozy notes from recent orders (˶ᵔ ᵕ ᵔ˶)",
        my: "လတ်တလော အော်ဒါလေးတွေရဲ့ Unboxing ပုံရိပ်လေးတွေနဲ့ ချစ်စရာ မှတ်စုလေးများ (˶ᵔ ᵕ ᵔ˶)"
    },
    reviews_featured_title: {
        en: "♡ featured parcel snapshots",
        my: "♡ အမှတ်တရ ပါဆယ်ဓာတ်ပုံလေးများ"
    },
    reviews_form_title: {
        en: "♡ write a note for the scrapbook",
        my: "♡ အမှတ်တရစာအုပ်လေးမှာ စာရေးခဲ့ပါ"
    },
    reviews_submit_btn: {
        en: "post review (˶ᵔ ᵕ ᵔ˶)",
        my: "Review တင်မည် (˶ᵔ ᵕ ᵔ˶)"
    },

    /* ── changelog ── */
    changelog_main_title: {
        en: "what's new ♡",
        my: "အသစ်ထွက်ရှိချက်များ ♡"
    },
    changelog_subtitle: {
        en: "track our latest features, policy updates & website improvements",
        my: "ဝဘ်ဆိုက်၏ နောက်ဆုံးထွက် ပြင်ဆင်ချက်များနှင့် လုပ်ဆောင်ချက်များကို ကြည့်ရှုပါ"
    },
    changelog_nav_home: {
        en: "← Back to Shop",
        my: "← ဆိုင်သို့ ပြန်သွားမည်"
    },
    changelog_nav_orders: {
        en: "My Orders ♡",
        my: "ကျွန်ုပ်၏ အော်ဒါများ ♡"
    },
    changelog_doc_title: {
        en: "♡ Update Log & Documentation ♡",
        my: "♡ နောက်ဆုံးရ အမှတ်တရ မှတ်တမ်းများ ♡"
    }
};

window.translations = translations;

window.getLang = function () {
    try {
        const saved = localStorage.getItem('selected_lang');
        return SUPPORTED_LANGS.includes(saved) ? saved : 'en';
    } catch (e) {
        return 'en';
    }
};

window.t = function (key) {
    const lang = window.getLang();
    if (translations[key] && translations[key][lang]) {
        return translations[key][lang];
    }
    if (translations[key] && translations[key].en) {
        return translations[key].en;
    }
    return key;
};

window.setLanguage = function (lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
    try {
        localStorage.setItem('selected_lang', safeLang);
    } catch (e) {
        console.warn("LocalStorage is blocked, language switch will only persist for this session:", e);
    }
    window.applyTranslations(safeLang);
};

window.applyTranslations = function (lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : window.getLang();

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
        const key = element.getAttribute('data-i18n');
        element.innerHTML = window.t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = window.t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (element) {
        const key = element.getAttribute('data-i18n-title');
        const text = window.t(key);
        if (element.tagName === 'TITLE') {
            element.textContent = text;
        } else {
            element.setAttribute('title', text);
        }
    });

    document.querySelectorAll('.lang-pill-btn').forEach(function (btn) {
        const btnLang = btn.getAttribute('data-lang');
        btn.classList.toggle('active', btnLang === activeLang);
    });

    document.documentElement.lang = activeLang;
    document.body.style.lineHeight = (activeLang === 'my') ? '1.65' : '';

    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: activeLang } }));
};

document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
        const btn = e.target.closest('.lang-pill-btn, [data-lang]');
        if (btn) {
            const lang = btn.getAttribute('data-lang');
            if (lang) {
                window.setLanguage(lang);
            }
        }
    });

    window.applyTranslations(window.getLang());
});