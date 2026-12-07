const SHOP={
name:'極地的珍道具店',
mail:'polargizmo.party@gmail.com',
logo:'images/icon.png'
};
// メニュー(右上)。項目を画像にするときは、3つ目に画像のパスを足す 例: ['guide.html','お買い物ガイド','images/nav-guide.png']
const NAV=[
['/products','取り扱い道具','images/h2-items.png'],
['/guide','お買い物ガイド','images/h2-guide.png'],
['/about','アバウト当店','images/h2-about.png'],
['/news','お知らせ','images/h2-news.png']
];
const FOOT=[
['/guide','お買い物ガイド'],
['/tokushoho','特定商取引法に基づく表記'],
['/about','アバウト当店']
];
const link=n=>'<a href="'+n[0]+'">'+(n[2]?'<img src="'+n[2]+'" alt="'+n[1]+'">':n[1])+'</a>';
const links=list=>list.map(link).join('');
const logo=SHOP.logo
?'<a class="logo-img" href="/"><img src="'+SHOP.logo+'" alt="'+SHOP.name+'"></a>'
:'<a class="logo" href="/"><span class="seal">極</span>'+SHOP.name+'</a>';
function put(el,html){
const t=document.createElement('template');
t.innerHTML=html;
el.replaceWith(t.content);
}
customElements.define('site-header',class extends HTMLElement{
connectedCallback(){
put(this,'<header>'+logo+'<nav>'+links(NAV)+'</nav></header>');
}
});
customElements.define('site-footer',class extends HTMLElement{
connectedCallback(){
put(this,'<footer><p>'+links(FOOT)+'</p><p>&copy; '+SHOP.name+' / お問い合わせ：'+SHOP.mail+'</p></footer>');
}
});
