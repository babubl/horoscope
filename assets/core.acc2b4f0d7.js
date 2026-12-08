/* astronomy-engine 2.1.19 (MIT) — Don Cross, https://github.com/cosinekitty/astronomy */
/*
 MIT


    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
var $jscomp=$jscomp||{};$jscomp.scope={};$jscomp.createTemplateTagFirstArg=function(r){return r.raw=r};$jscomp.createTemplateTagFirstArgWithRaw=function(r,u){r.raw=u;return r};$jscomp.arrayIteratorImpl=function(r){var u=0;return function(){return u<r.length?{done:!1,value:r[u++]}:{done:!0}}};$jscomp.arrayIterator=function(r){return{next:$jscomp.arrayIteratorImpl(r)}};$jscomp.makeIterator=function(r){var u="undefined"!=typeof Symbol&&Symbol.iterator&&r[Symbol.iterator];return u?u.call(r):$jscomp.arrayIterator(r)};
$jscomp.getGlobal=function(r){r=["object"==typeof globalThis&&globalThis,r,"object"==typeof window&&window,"object"==typeof self&&self,"object"==typeof global&&global];for(var u=0;u<r.length;++u){var e=r[u];if(e&&e.Math==Math)return e}throw Error("Cannot find global object");};$jscomp.global=$jscomp.getGlobal(this);$jscomp.ASSUME_ES5=!1;$jscomp.ASSUME_NO_NATIVE_MAP=!1;$jscomp.ASSUME_NO_NATIVE_SET=!1;$jscomp.SIMPLE_FROUND_POLYFILL=!1;$jscomp.ISOLATE_POLYFILLS=!1;$jscomp.FORCE_POLYFILL_PROMISE=!1;
$jscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION=!1;$jscomp.defineProperty=$jscomp.ASSUME_ES5||"function"==typeof Object.defineProperties?Object.defineProperty:function(r,u,e){if(r==Array.prototype||r==Object.prototype)return r;r[u]=e.value;return r};$jscomp.IS_SYMBOL_NATIVE="function"===typeof Symbol&&"symbol"===typeof Symbol("x");$jscomp.TRUST_ES6_POLYFILLS=!$jscomp.ISOLATE_POLYFILLS||$jscomp.IS_SYMBOL_NATIVE;$jscomp.polyfills={};$jscomp.propertyToPolyfillSymbol={};
$jscomp.POLYFILL_PREFIX="$jscp$";var $jscomp$lookupPolyfilledValue=function(r,u){var e=$jscomp.propertyToPolyfillSymbol[u];if(null==e)return r[u];e=r[e];return void 0!==e?e:r[u]};$jscomp.polyfill=function(r,u,e,C){u&&($jscomp.ISOLATE_POLYFILLS?$jscomp.polyfillIsolated(r,u,e,C):$jscomp.polyfillUnisolated(r,u,e,C))};
$jscomp.polyfillUnisolated=function(r,u,e,C){e=$jscomp.global;r=r.split(".");for(C=0;C<r.length-1;C++){var A=r[C];if(!(A in e))return;e=e[A]}r=r[r.length-1];C=e[r];u=u(C);u!=C&&null!=u&&$jscomp.defineProperty(e,r,{configurable:!0,writable:!0,value:u})};
$jscomp.polyfillIsolated=function(r,u,e,C){var A=r.split(".");r=1===A.length;C=A[0];C=!r&&C in $jscomp.polyfills?$jscomp.polyfills:$jscomp.global;for(var w=0;w<A.length-1;w++){var Q=A[w];if(!(Q in C))return;C=C[Q]}A=A[A.length-1];e=$jscomp.IS_SYMBOL_NATIVE&&"es6"===e?C[A]:null;u=u(e);null!=u&&(r?$jscomp.defineProperty($jscomp.polyfills,A,{configurable:!0,writable:!0,value:u}):u!==e&&(void 0===$jscomp.propertyToPolyfillSymbol[A]&&($jscomp.propertyToPolyfillSymbol[A]=$jscomp.IS_SYMBOL_NATIVE?$jscomp.global.Symbol(A):
$jscomp.POLYFILL_PREFIX+A),$jscomp.defineProperty(C,$jscomp.propertyToPolyfillSymbol[A],{configurable:!0,writable:!0,value:u})))};$jscomp.polyfill("Math.log10",function(r){return r?r:function(u){return Math.log(u)/Math.LN10}},"es6","es3");$jscomp.polyfill("Number.isFinite",function(r){return r?r:function(u){return"number"!==typeof u?!1:!isNaN(u)&&Infinity!==u&&-Infinity!==u}},"es6","es3");
$jscomp.polyfill("Math.hypot",function(r){return r?r:function(u){if(2>arguments.length)return arguments.length?Math.abs(arguments[0]):0;var e,C,A;for(e=A=0;e<arguments.length;e++)A=Math.max(A,Math.abs(arguments[e]));if(1E100<A||1E-100>A){if(!A)return A;for(e=C=0;e<arguments.length;e++){var w=Number(arguments[e])/A;C+=w*w}return Math.sqrt(C)*A}for(e=C=0;e<arguments.length;e++)w=Number(arguments[e]),C+=w*w;return Math.sqrt(C)}},"es6","es3");
$jscomp.polyfill("Number.MAX_SAFE_INTEGER",function(){return 9007199254740991},"es6","es3");$jscomp.polyfill("Number.isInteger",function(r){return r?r:function(u){return Number.isFinite(u)?u===Math.floor(u):!1}},"es6","es3");$jscomp.polyfill("Number.isSafeInteger",function(r){return r?r:function(u){return Number.isInteger(u)&&Math.abs(u)<=Number.MAX_SAFE_INTEGER}},"es6","es3");
$jscomp.polyfill("Math.cbrt",function(r){return r?r:function(u){if(0===u)return u;u=Number(u);var e=Math.pow(Math.abs(u),1/3);return 0>u?-e:e}},"es6","es3");
(function(r){"object"===typeof exports&&"undefined"!==typeof module?module.exports=r():"function"===typeof define&&define.amd?define([],r):("undefined"!==typeof window?window:"undefined"!==typeof global?global:"undefined"!==typeof self?self:this).Astronomy=r()})(function(){return function(){function r(u,e,C){function A(N,T){if(!e[N]){if(!u[N]){var ka="function"==typeof require&&require;if(!T&&ka)return ka(N,!0);if(w)return w(N,!0);T=Error("Cannot find module '"+N+"'");throw T.code="MODULE_NOT_FOUND",
T;}T=e[N]={exports:{}};u[N][0].call(T.exports,function(sa){return A(u[N][1][sa]||sa)},T,T.exports,r,u,e,C)}return e[N].exports}for(var w="function"==typeof require&&require,Q=0;Q<C.length;Q++)A(C[Q]);return A}return r}()({1:[function(r,u,e){function C(a){switch(a){case m.Sun:return 2.959122082855911E-4;case m.Mercury:return 4.912547451450812E-11;case m.Venus:return 7.243452486162703E-10;case m.Earth:return 8.887692390113509E-10;case m.Moon:return 1.093189565989891E-11;case m.EMB:return 8.997011346712498E-10;
case m.Mars:return 9.549535105779258E-11;case m.Jupiter:return 2.825345909524226E-7;case m.Saturn:return 8.459715185680659E-8;case m.Uranus:return 1.292024916781969E-8;case m.Neptune:return 1.524358900784276E-8;case m.Pluto:return 2.18869976542597E-12;default:throw"Do not know mass product for body: "+a;}}function A(a){if(!0!==a&&!1!==a)throw console.trace(),"Value is not boolean: "+a;return a}function w(a){if(!Number.isFinite(a))throw console.trace(),"Value is not a finite number: "+a;return a}function Q(a){return a-
Math.floor(a)}function N(a,b){var c=a.x*a.x+a.y*a.y+a.z*a.z;if(1E-8>Math.abs(c))throw"AngleBetween: first vector is too short.";var d=b.x*b.x+b.y*b.y+b.z*b.z;if(1E-8>Math.abs(d))throw"AngleBetween: second vector is too short.";a=(a.x*b.x+a.y*b.y+a.z*b.z)/Math.sqrt(c*d);return-1>=a?180:1<=a?0:e.RAD2DEG*Math.acos(a)}function T(a){a=ld.indexOf(a);return 0<=a?md[a]:null}function ka(a){return(a=T(a))&&0<a.dist?a:null}function sa(a){var b=2E3+(a-14)/365.24217;if(-500>b)return a=(b-1820)/100,-20+32*a*a;
if(500>b){a=b/100;b=a*a;var c=a*b;return 10583.6-1014.41*a+33.78311*b-5.952053*c-.1798452*b*b+.022174192*b*c+.0090316521*c*c}if(1600>b)return a=(b-1E3)/100,b=a*a,c=a*b,1574.2-556.01*a+71.23472*b+.319781*c-.8503463*b*b-.005050998*b*c+.0083572073*c*c;if(1700>b)return a=b-1600,b=a*a,120-.9808*a-.01532*b+a*b/7129;if(1800>b)return a=b-1700,b=a*a,8.83+.1603*a-.0059285*b+1.3336E-4*a*b-b*b/1174E3;if(1860>b){a=b-1800;b=a*a;c=a*b;var d=b*b;return 13.72-.332447*a+.0068612*b+.0041116*c-3.7436E-4*d+1.21272E-5*
b*c-1.699E-7*c*c+8.75E-10*c*d}if(1900>b)return a=b-1860,b=a*a,c=a*b,7.62+.5737*a-.251754*b+.01680668*c-4.473624E-4*b*b+b*c/233174;if(1920>b)return a=b-1900,b=a*a,-2.79+1.494119*a-.0598939*b+.0061966*a*b-1.97E-4*b*b;if(1941>b)return a=b-1920,b=a*a,21.2+.84493*a-.0761*b+.0020936*a*b;if(1961>b)return a=b-1950,b=a*a,29.07+.407*a-b/233+a*b/2547;if(1986>b)return a=b-1975,b=a*a,45.45+1.067*a-b/260-a*b/718;if(2005>b)return a=b-2E3,b=a*a,c=a*b,63.86+.3345*a-.060374*b+.0017275*c+6.51814E-4*b*b+2.373599E-5*
b*c;if(2050>b)return a=b-2E3,62.92+.32217*a+.005589*a*a;if(2150>b)return a=(b-1820)/100,-20+32*a*a-.5628*(2150-b);a=(b-1820)/100;return-20+32*a*a}function Vb(a){return a+Wb(a)/86400}function v(a){return a instanceof O?a:new O(a)}function Xb(a){a=a.tt/36525;return(((((-4.34E-8*a-5.76E-7)*a+.0020034)*a-1.831E-4)*a-46.836769)*a+84381.406)/3600}function da(a){if(!$a||1E-6<Math.abs($a.tt-a.tt)){var b=a.tt/36525;var c=(1287104.79305+1.295965810481E8*b)%1296E3*4.84813681109536E-6;var d=(335779.526232+1.7395272628478E9*
b)%1296E3*4.84813681109536E-6,f=(450160.398036-6962890.5431*b)%1296E3*4.84813681109536E-6,g=Math.sin(f),h=Math.cos(f),l=(-172064161-174666*b)*g+33386*h,k=(92052331+9086*b)*h+15377*g;h=2*(d-(1072260.70369+1.602961601209E9*b)%1296E3*4.84813681109536E-6+f);g=Math.sin(h);h=Math.cos(h);l+=(-13170906-1675*b)*g-13696*h;k+=(5730336-3015*b)*h-4587*g;h=2*(d+f);g=Math.sin(h);h=Math.cos(h);l+=(-2276413-234*b)*g+2796*h;k+=(978459-485*b)*h+1374*g;h=2*f;g=Math.sin(h);h=Math.cos(h);l+=(2074554+207*b)*g-698*h;k+=
(-897492+470*b)*h-291*g;g=Math.sin(c);h=Math.cos(c);c=-1.35E-4+1E-7*(l+((1475877-3633*b)*g+11817*h));b=3.88E-4+1E-7*(k+((73871-184*b)*h-1924*g));g=Xb(a);$a={tt:a.tt,dpsi:c,deps:b,ee:c*Math.cos(g*e.DEG2RAD)/15,mobl:g,tobl:g+b/3600}}return $a}function Yb(a,b){var c=a*e.DEG2RAD;a=Math.cos(c);c=Math.sin(c);return[b[0],b[1]*a-b[2]*c,b[1]*c+b[2]*a]}function ea(a){function b(D,G,P,fa){for(var L=[],ta=0;ta<=G-D;++ta){var ua=L,ub=ua.push,vb,Zb=P,nd=fa,$b=[];for(vb=0;vb<=nd-Zb;++vb)$b.push(0);ub.call(ua,{min:Zb,
array:$b})}return{min:D,array:L}}function c(D,G,P){D=D.array[G-D.min];return D.array[P-D.min]}function d(D,G,P){D=y.array[D-y.min];D.array[G-D.min]=P}function f(D,G,P){D=x.array[D-x.min];D.array[G-D.min]=P}function g(D,G,P,fa,L){L(D*P-G*fa,G*P+D*fa)}function h(D){return Math.sin(U*D)}function l(D,G,P,fa){var L={x:1,y:0};D=[0,D,G,P,fa];for(G=1;4>=G;++G)0!==D[G]&&g(L.x,L.y,c(y,D[G],G),c(x,D[G],G),function(ta,ua){return L.x=ta,L.y=ua});return L}function k(D,G,P,fa,L,ta,ua,ub){L=l(L,ta,ua,ub);q+=D*L.y;
t+=G*L.y;ab+=P*L.x;va+=fa*L.x}++e.CalcMoonCount;a=a.tt/36525;var n,p,q,t,y=b(-6,6,1,4),x=b(-6,6,1,4);var z=a*a;var ab=t=q=0;var va=3422.7;var la=h(.19833+.05611*a);var ha=h(.27869+.04508*a);var V=h(.16827-.36903*a);var ba=h(.34734-5.37261*a);var La=h(.10498-5.37899*a);var bb=h(.42681-.41855*a),od=h(.14943-5.37511*a);var cb=.84*la+.31*ha+14.27*V+7.26*ba+.28*La+.24*bb;var wb=2.94*la+.31*ha+14.27*V+9.34*ba+1.12*La+.83*bb;var db=-6.4*la-1.89*bb;ha=.21*la+.31*ha+14.27*V-88.7*ba-15.3*La+.24*bb-1.86*od;
V=cb-db;la=-3.332E-6*h(.59734-5.37261*a)-5.39E-7*h(.35498-5.37899*a)-6.4E-8*h(.39943-5.37511*a);cb=U*Q(.60643382+1336.85522467*a-3.13E-6*z)+cb/ia;wb=U*Q(.37489701+1325.55240982*a+2.565E-5*z)+wb/ia;db=U*Q(.99312619+99.99735956*a-4.4E-7*z)+db/ia;ha=U*Q(.25909118+1342.2278298*a-8.92E-6*z)+ha/ia;La=U*Q(.82736186+1236.85308708*a-3.97E-6*z)+V/ia;for(n=1;4>=n;++n){switch(n){case 1:V=wb;z=4;ba=1.000002208;break;case 2:V=db;z=3;ba=.997504612-.002495388*a;break;case 3:V=ha;z=4;ba=1.000002708+139.978*la;break;
case 4:V=La;z=6;ba=1;break;default:throw"Internal error: I = "+n;}d(0,n,1);d(1,n,Math.cos(V)*ba);f(0,n,0);f(1,n,Math.sin(V)*ba);for(p=2;p<=z;++p)g(c(y,p-1,n),c(x,p-1,n),c(y,1,n),c(x,1,n),function(D,G){return d(p,n,D),f(p,n,G)});for(p=1;p<=z;++p)d(-p,n,c(y,p,n)),f(-p,n,-c(x,p,n))}k(13.902,14.06,-.001,.2607,0,0,0,4);k(.403,-4.01,.394,.0023,0,0,0,3);k(2369.912,2373.36,.601,28.2333,0,0,0,2);k(-125.154,-112.79,-.725,-.9781,0,0,0,1);k(1.979,6.98,-.445,.0433,1,0,0,4);k(191.953,192.72,.029,3.0861,1,0,0,2);
k(-8.466,-13.51,.455,-.1093,1,0,0,1);k(22639.5,22609.07,.079,186.5398,1,0,0,0);k(18.609,3.59,-.094,.0118,1,0,0,-1);k(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2);k(3.215,5.44,.192,-.0386,1,0,0,-3);k(-38.428,-38.64,.001,.6008,1,0,0,-4);k(-.393,-1.43,-.092,.0086,1,0,0,-6);k(-.289,-1.59,.123,-.0053,0,1,0,4);k(-24.42,-25.1,.04,-.3,0,1,0,2);k(18.023,17.93,.007,.1494,0,1,0,1);k(-668.146,-126.98,-1.302,-.3997,0,1,0,0);k(.56,.32,-.001,-.0037,0,1,0,-1);k(-165.145,-165.06,.054,1.9178,0,1,0,-2);k(-1.877,-6.46,
-.416,.0339,0,1,0,-4);k(.213,1.02,-.074,.0054,2,0,0,4);k(14.387,14.78,-.017,.2833,2,0,0,2);k(-.586,-1.2,.054,-.01,2,0,0,1);k(769.016,767.96,.107,10.1657,2,0,0,0);k(1.75,2.01,-.018,.0155,2,0,0,-1);k(-211.656,-152.53,5.679,-.3039,2,0,0,-2);k(1.225,.91,-.03,-.0088,2,0,0,-3);k(-30.773,-34.07,-.308,.3722,2,0,0,-4);k(-.57,-1.4,-.074,.0109,2,0,0,-6);k(-2.921,-11.75,.787,-.0484,1,1,0,2);k(1.267,1.52,-.022,.0164,1,1,0,1);k(-109.673,-115.18,.461,-.949,1,1,0,0);k(-205.962,-182.36,2.056,1.4437,1,1,0,-2);k(.233,
.36,.012,-.0025,1,1,0,-3);k(-4.391,-9.66,-.471,.0673,1,1,0,-4);k(.283,1.53,-.111,.006,1,-1,0,4);k(14.577,31.7,-1.54,.2302,1,-1,0,2);k(147.687,138.76,.679,1.1528,1,-1,0,0);k(-1.089,.55,.021,0,1,-1,0,-1);k(28.475,23.59,-.443,-.2257,1,-1,0,-2);k(-.276,-.38,-.006,-.0036,1,-1,0,-3);k(.636,2.27,.146,-.0102,1,-1,0,-4);k(-.189,-1.68,.131,-.0028,0,2,0,2);k(-7.486,-.66,-.037,-.0086,0,2,0,0);k(-8.096,-16.35,-.74,.0918,0,2,0,-2);k(-5.741,-.04,0,-9E-4,0,0,2,2);k(.255,0,0,0,0,0,2,1);k(-411.608,-.2,0,-.0124,0,0,
2,0);k(.584,.84,0,.0071,0,0,2,-1);k(-55.173,-52.14,0,-.1052,0,0,2,-2);k(.254,.25,0,-.0017,0,0,2,-3);k(.025,-1.67,0,.0031,0,0,2,-4);k(1.06,2.96,-.166,.0243,3,0,0,2);k(36.124,50.64,-1.3,.6215,3,0,0,0);k(-13.193,-16.4,.258,-.1187,3,0,0,-2);k(-1.187,-.74,.042,.0074,3,0,0,-4);k(-.293,-.31,-.002,.0046,3,0,0,-6);k(-.29,-1.45,.116,-.0051,2,1,0,2);k(-7.649,-10.56,.259,-.1038,2,1,0,0);k(-8.627,-7.59,.078,-.0192,2,1,0,-2);k(-2.74,-2.54,.022,.0324,2,1,0,-4);k(1.181,3.32,-.212,.0213,2,-1,0,2);k(9.703,11.67,-.151,
.1268,2,-1,0,0);k(-.352,-.37,.001,-.0028,2,-1,0,-1);k(-2.494,-1.17,-.003,-.0017,2,-1,0,-2);k(.36,.2,-.012,-.0043,2,-1,0,-4);k(-1.167,-1.25,.008,-.0106,1,2,0,0);k(-7.412,-6.12,.117,.0484,1,2,0,-2);k(-.311,-.65,-.032,.0044,1,2,0,-4);k(.757,1.82,-.105,.0112,1,-2,0,2);k(2.58,2.32,.027,.0196,1,-2,0,0);k(2.533,2.4,-.014,-.0212,1,-2,0,-2);k(-.344,-.57,-.025,.0036,0,3,0,-2);k(-.992,-.02,0,0,1,0,2,2);k(-45.099,-.02,0,-.001,1,0,2,0);k(-.179,-9.52,0,-.0833,1,0,2,-2);k(-.301,-.33,0,.0014,1,0,2,-4);k(-6.382,-3.37,
0,-.0481,1,0,-2,2);k(39.528,85.13,0,-.7136,1,0,-2,0);k(9.366,.71,0,-.0112,1,0,-2,-2);k(.202,.02,0,0,1,0,-2,-4);k(.415,.1,0,.0013,0,1,2,0);k(-2.152,-2.26,0,-.0066,0,1,2,-2);k(-1.44,-1.3,0,.0014,0,1,-2,2);k(.384,-.04,0,0,0,1,-2,-2);k(1.938,3.6,-.145,.0401,4,0,0,0);k(-.952,-1.58,.052,-.013,4,0,0,-2);k(-.551,-.94,.032,-.0097,3,1,0,0);k(-.482,-.57,.005,-.0045,3,1,0,-2);k(.681,.96,-.026,.0115,3,-1,0,0);k(-.297,-.27,.002,-9E-4,2,2,0,-2);k(.254,.21,-.003,0,2,-2,0,-2);k(-.25,-.22,.004,.0014,1,3,0,-2);k(-3.996,
0,0,4E-4,2,0,2,0);k(.557,-.75,0,-.009,2,0,2,-2);k(-.459,-.38,0,-.0053,2,0,-2,2);k(-1.298,.74,0,4E-4,2,0,-2,0);k(.538,1.14,0,-.0141,2,0,-2,-2);k(.263,.02,0,0,1,1,2,0);k(.426,.07,0,-6E-4,1,1,-2,-2);k(-.304,.03,0,3E-4,1,-1,2,0);k(-.372,-.19,0,-.0027,1,-1,-2,2);k(.418,0,0,0,0,0,4,0);k(-.33,-.04,0,0,3,0,2,0);z=-526.069*l(0,0,1,-2).y;z+=-3.352*l(0,0,1,-4).y;z+=44.297*l(1,0,1,-2).y;z+=-6*l(1,0,1,-4).y;z+=20.599*l(-1,0,1,0).y;z+=-30.598*l(-1,0,1,-2).y;z+=-24.649*l(-2,0,1,0).y;z+=-2*l(-2,0,1,-2).y;z+=-22.571*
l(0,1,1,-2).y;z+=10.985*l(0,-1,1,-2).y;q+=.82*h(.7736-62.5512*a)+.31*h(.0466-125.1025*a)+.35*h(.5785-25.1042*a)+.66*h(.4591+1335.8075*a)+.64*h(.313-91.568*a)+1.14*h(.148+1331.2898*a)+.21*h(.5918+1056.5859*a)+.44*h(.5784+1322.8595*a)+.24*h(.2275-5.7374*a)+.28*h(.2965+2.6929*a)+.33*h(.3132+6.3368*a);a=ha+t/ia;a=(1.000002708+139.978*la)*(18518.511+1.189+ab)*Math.sin(a)-6.24*Math.sin(3*a)+z;return{geo_eclip_lon:U*Q((cb+q/ia)/U),geo_eclip_lat:Math.PI/648E3*a,distance_au:ia*pd/(.999953253*va)}}function ac(a,
b){return[a.rot[0][0]*b[0]+a.rot[1][0]*b[1]+a.rot[2][0]*b[2],a.rot[0][1]*b[0]+a.rot[1][1]*b[1]+a.rot[2][1]*b[2],a.rot[0][2]*b[0]+a.rot[1][2]*b[1]+a.rot[2][2]*b[2]]}function wa(a,b,c){b=Ma(b,c);return ac(b,a)}function Ma(a,b){a=a.tt/36525;var c=84381.406,d=((((3.337E-7*a-4.67E-7)*a-.00772503)*a+.0512623)*a-.025754)*a+c;c*=4.84813681109536E-6;var f=((((-9.51E-8*a+1.32851E-4)*a-.00114045)*a-1.0790069)*a+5038.481507)*a*4.84813681109536E-6;d*=4.84813681109536E-6;var g=((((-5.6E-8*a+1.70663E-4)*a-.00121197)*
a-2.3814292)*a+10.556403)*a*4.84813681109536E-6;a=Math.sin(c);c=Math.cos(c);var h=Math.sin(-f);f=Math.cos(-f);var l=Math.sin(-d);d=Math.cos(-d);var k=Math.sin(g),n=Math.cos(g);g=n*f-h*k*d;var p=n*h*c+k*d*f*c-a*k*l,q=n*h*a+k*d*f*a+c*k*l,t=-k*f-h*n*d,y=-k*h*c+n*d*f*c-a*n*l;k=-k*h*a+n*d*f*a+c*n*l;h*=l;n=-l*f*c-a*d;a=-l*f*a+d*c;if(b===F.Into2000)return new J([[g,p,q],[t,y,k],[h,n,a]]);if(b===F.From2000)return new J([[g,t,h],[p,y,n],[q,k,a]]);throw"Invalid precess direction";}function ca(a){if(!eb||eb.tt!==
a.tt){var b=a.tt/36525,c=15*da(a).ee,d=(.779057273264+.00273781191135448*a.ut+a.ut%1)%1*360;0>d&&(d+=360);b=((c+.014506+((((-3.68E-8*b-2.9956E-5)*b-4.4E-7)*b+1.3915817)*b+4612.156534)*b)/3600+d)%360/15;0>b&&(b+=24);eb={tt:a.tt,st:b}}return eb.st}function bc(a){a=v(a);return ca(a)}function xb(a,b){var c=a.latitude*e.DEG2RAD,d=Math.sin(c);c=Math.cos(c);var f=1/Math.hypot(c,.996647180302104*d),g=a.height/1E3,h=6378.1366*f+g;b=(15*b+a.longitude)*e.DEG2RAD;a=Math.sin(b);b=Math.cos(b);return{pos:[h*c*b/
e.KM_PER_AU,h*c*a/e.KM_PER_AU,(6335.438815127603*f+g)*d/e.KM_PER_AU],vel:[-7.292115E-5*h*c*a*86400/e.KM_PER_AU,7.292115E-5*h*c*b*86400/e.KM_PER_AU,0]}}function xa(a,b,c){b=Na(b,c);return ac(b,a)}function Na(a,b){a=da(a);var c=a.mobl*e.DEG2RAD,d=a.tobl*e.DEG2RAD,f=4.84813681109536E-6*a.dpsi;a=Math.cos(c);c=Math.sin(c);var g=Math.cos(d),h=Math.sin(d);d=Math.cos(f);var l=Math.sin(f);f=-l*a;var k=-l*c,n=l*g,p=d*a*g+c*h,q=d*c*g-a*h;l*=h;var t=d*a*h-c*g;a=d*c*h+a*g;if(b===F.From2000)return new J([[d,n,
l],[f,p,t],[k,q,a]]);if(b===F.Into2000)return new J([[d,f,k],[n,p,q],[l,t,a]]);throw"Invalid precess direction";}function fb(a,b,c){return c===F.Into2000?wa(xa(a,b,c),b,c):xa(wa(a,b,c),b,c)}function cc(a,b){var c=ca(a);b=xb(b,c).pos;return fb(b,a,F.Into2000)}function qd(a){if(!(a instanceof Array)||3!==a.length)return!1;for(var b=0;3>b;++b){if(!(a[b]instanceof Array)||3!==a[b].length)return!1;for(var c=0;3>c;++c)if(!Number.isFinite(a[b][c]))return!1}return!0}function yb(a,b){return new E(a[0],a[1],
a[2],b)}function dc(a,b){b=yb(a,b);var c=b.x*b.x+b.y*b.y,d=Math.sqrt(c+b.z*b.z);if(0===c){if(0===b.z)throw"Indeterminate sky coordinates";return new gb(0,0>b.z?-90:90,d,b)}var f=e.RAD2HOUR*Math.atan2(b.y,b.x);0>f&&(f+=24);return new gb(f,e.RAD2DEG*Math.atan2(a[2],Math.sqrt(c)),d,b)}function ya(a,b){var c=a*e.DEG2RAD;a=Math.cos(c);c=Math.sin(c);return[a*b[0]+c*b[1],a*b[1]-c*b[0],b[2]]}function hb(a,b,c,d,f){a=v(a);za(b);w(c);w(d);var g=Math.sin(b.latitude*e.DEG2RAD),h=Math.cos(b.latitude*e.DEG2RAD),
l=Math.sin(b.longitude*e.DEG2RAD),k=Math.cos(b.longitude*e.DEG2RAD);b=Math.sin(d*e.DEG2RAD);var n=Math.cos(d*e.DEG2RAD),p=Math.sin(c*e.HOUR2RAD),q=Math.cos(c*e.HOUR2RAD),t=[h*k,h*l,g];g=[-g*k,-g*l,h];l=[l,-k,0];h=-15*ca(a);a=ya(h,t);t=ya(h,g);l=ya(h,l);b=[n*q,n*p,b];p=b[0]*a[0]+b[1]*a[1]+b[2]*a[2];n=b[0]*t[0]+b[1]*t[1]+b[2]*t[2];t=b[0]*l[0]+b[1]*l[1]+b[2]*l[2];q=Math.hypot(n,t);0<q?(n=-e.RAD2DEG*Math.atan2(t,n),0>n&&(n+=360)):n=0;p=e.RAD2DEG*Math.atan2(q,p);q=d;if(f&&(d=p,f=Oa(f,90-p),p-=f,0<f&&3E-4<
p)){c=Math.sin(p*e.DEG2RAD);q=Math.cos(p*e.DEG2RAD);t=Math.sin(d*e.DEG2RAD);d=Math.cos(d*e.DEG2RAD);f=[];for(l=0;3>l;++l)f.push((b[l]-d*a[l])/t*c+a[l]*q);q=Math.hypot(f[0],f[1]);0<q?(c=e.RAD2HOUR*Math.atan2(f[1],f[0]),0>c&&(c+=24)):c=0;q=e.RAD2DEG*Math.atan2(f[2],q)}return new ec(n,90-p,c,q)}function za(a){if(!(a instanceof zb))throw"Not an instance of the Observer class: "+a;w(a.latitude);w(a.longitude);w(a.height);if(-90>a.latitude||90<a.latitude)throw"Latitude "+a.latitude+" is out of range. Must be -90..+90.";
return a}function fc(a){a=v(a).AddDays(-1/e.C_AUDAY);var b=Aa(M.Earth,a),c=$jscomp.makeIterator(fb([-b.x,-b.y,-b.z],a,F.From2000));b=c.next().value;var d=c.next().value,f=c.next().value,g=e.DEG2RAD*da(a).tobl;c=Math.cos(g);g=Math.sin(g);a=new E(b,d,f,a);return Ab(a,c,g)}function Pa(a,b,c,d,f){za(c);A(d);A(f);b=v(b);c=cc(b,c);a=W(a,b,f);a=[a.x-c[0],a.y-c[1],a.z-c[2]];if(!d)return dc(a,b);d=fb(a,b,F.From2000);return dc(d,b)}function Ab(a,b,c){var d=a.x,f=a.y*b+a.z*c;c=-a.y*c+a.z*b;var g=Math.hypot(d,
f);b=0;0<g&&(b=e.RAD2DEG*Math.atan2(f,d),0>b&&(b+=360));g=e.RAD2DEG*Math.atan2(c,g);a=new E(d,f,c,a.t);return new gc(a,g,b)}function Qa(a){var b=da(a.t),c=wa([a.x,a.y,a.z],a.t,F.From2000),d=$jscomp.makeIterator(xa(c,a.t,F.From2000));c=d.next().value;var f=d.next().value;d=d.next().value;a=new E(c,f,d,a.t);b=b.tobl*e.DEG2RAD;return Ab(a,Math.cos(b),Math.sin(b))}function Y(a){a=v(a);var b=ea(a),c=b.distance_au*Math.cos(b.geo_eclip_lat);b=[c*Math.cos(b.geo_eclip_lon),c*Math.sin(b.geo_eclip_lon),b.distance_au*
Math.sin(b.geo_eclip_lat)];b=Yb(Xb(a),b);b=wa(b,a,F.Into2000);return new E(b[0],b[1],b[2],a)}function ib(a){var b=v(a);a=ea(b);var c=a.distance_au*Math.cos(a.geo_eclip_lat),d=[c*Math.cos(a.geo_eclip_lon),c*Math.sin(a.geo_eclip_lon),a.distance_au*Math.sin(a.geo_eclip_lat)];c=da(b);d=Yb(c.mobl,d);d=xa(d,b,F.From2000);b=yb(d,b);c=c.tobl*e.DEG2RAD;b=Ab(b,Math.cos(c),Math.sin(c));return new Ba(b.elat,b.elon,a.distance_au)}function Ra(a){a=v(a);var b=a.AddDays(-1E-5),c=a.AddDays(1E-5);b=Y(b);c=Y(c);return new I((b.x+
c.x)/2,(b.y+c.y)/2,(b.z+c.z)/2,(c.x-b.x)/2E-5,(c.y-b.y)/2E-5,(c.z-b.z)/2E-5,a)}function Bb(a){a=v(a);var b=Ra(a);return new I(b.x/82.30056,b.y/82.30056,b.z/82.30056,b.vx/82.30056,b.vy/82.30056,b.vz/82.30056,a)}function ma(a,b,c){var d=1,f=0;a=$jscomp.makeIterator(a);for(var g=a.next();!g.done;g=a.next()){var h=0;g=$jscomp.makeIterator(g.value);for(var l=g.next();!l.done;l=g.next()){var k=$jscomp.makeIterator(l.value);l=k.next().value;var n=k.next().value;k=k.next().value;h+=l*Math.cos(n+b*k)}h*=d;
c&&(h%=U);f+=h;d*=b}return f}function Cb(a,b){var c=1,d=0,f=0,g=0;a=$jscomp.makeIterator(a);for(var h=a.next();!h.done;h=a.next()){var l=0,k=0;h=$jscomp.makeIterator(h.value);for(var n=h.next();!n.done;n=h.next()){var p=$jscomp.makeIterator(n.value);n=p.next().value;var q=p.next().value;p=p.next().value;q+=b*p;l+=n*p*Math.sin(q);0<g&&(k+=n*Math.cos(q))}f+=g*d*k-c*l;d=c;c*=b;++g}return f}function Db(a){return new B(a[0]+4.4036E-7*a[1]-1.90919E-7*a[2],-4.79966E-7*a[0]+.917482137087*a[1]-.397776982902*
a[2],.397776982902*a[1]+.917482137087*a[2])}function hc(a,b,c){var d=c*Math.cos(b);return[d*Math.cos(a),d*Math.sin(a),c*Math.sin(b)]}function Aa(a,b){var c=b.tt/365250,d=ma(a[0],c,!0),f=ma(a[1],c,!1);a=ma(a[2],c,!1);d=hc(d,f,a);return Db(d).ToAstroVector(b)}function Sa(a,b){var c=b/365250,d=ma(a[0],c,!0),f=ma(a[1],c,!1),g=ma(a[2],c,!1),h=Cb(a[0],c),l=Cb(a[1],c);c=Cb(a[2],c);var k=Math.cos(d),n=Math.sin(d),p=Math.cos(f),q=Math.sin(f);a=+(c*p*k)-g*q*k*l-g*p*n*h;h=+(c*p*n)-g*q*n*l+g*p*k*h;l=+(c*q)+g*
p*l;d=hc(d,f,g);f=[a/365250,h/365250,l/365250];d=Db(d);f=Db(f);return new X(b,d,f)}function jb(a,b,c,d){d/=d+2.959122082855911E-4;b=Aa(M[c],b);a.x+=d*b.x;a.y+=d*b.y;a.z+=d*b.z}function R(a,b,c,d){d/=d+2.959122082855911E-4;b=Sa(M[c],b);a.r.incr(b.r.mul(d));a.v.incr(b.v.mul(d));return b}function Ta(a,b,c){a=c.sub(a);c=a.quadrature();return a.mul(b/(c*Math.sqrt(c)))}function Ca(a,b,c,d){return new B(b.x+a*(c.x+a*d.x/2),b.y+a*(c.y+a*d.y/2),b.z+a*(c.z+a*d.z/2))}function Eb(a,b,c){return new B(b.x+a*c.x,
b.y+a*c.y,b.z+a*c.z)}function Fb(a,b){var c=a-b.tt,d=new Da(a),f=Ca(c,b.r,b.v,b.a),g=d.Acceleration(f).mean(b.a);f=Ca(c,b.r,b.v,g);b=b.v.add(g.mul(c));c=d.Acceleration(f);a=new Ua(a,f,b,c);return new ic(d,a)}function jc(a,b){a=Math.floor(a);return 0>a?0:a>=b?b-1:a}function Gb(a){var b=$jscomp.makeIterator(a);a=b.next().value;var c=$jscomp.makeIterator(b.next().value);var d=c.next().value;var f=c.next().value;c=c.next().value;var g=$jscomp.makeIterator(b.next().value);b=g.next().value;var h=g.next().value;
g=g.next().value;d=new X(a,new B(d,f,c),new B(b,h,g));a=new Da(d.tt);f=d.r.add(a.Sun.r);c=d.v.add(a.Sun.v);b=a.Acceleration(f);d=new Ua(d.tt,f,c,b);return new ic(a,d)}function kc(a,b,c){a=Gb(a);for(var d=Math.ceil((b-a.grav.tt)/c),f=0;f<d;++f)a=Fb(f+1===d?b:a.grav.tt+c,a.grav);return a}function Hb(a,b){var c=a.tt;var d=na[0][0];if(c<d||c>na[50][0])c=null;else{c=jc((c-d)/29200,50);if(!Ib[c]){d=Ib[c]=[];d[0]=Gb(na[c]).grav;d[200]=Gb(na[c+1]).grav;var f,g=d[0].tt;for(f=1;200>f;++f)d[f]=Fb(g+=146,d[f-
1]).grav;g=d[200].tt;var h=[];h[200]=d[200];for(f=199;0<f;--f)h[f]=Fb(g-=146,h[f+1]).grav;for(f=199;0<f;--f)g=f/200,d[f].r=d[f].r.mul(1-g).add(h[f].r.mul(g)),d[f].v=d[f].v.mul(1-g).add(h[f].v.mul(g)),d[f].a=d[f].a.mul(1-g).add(h[f].a.mul(g))}c=Ib[c]}if(d=c){f=jc((a.tt-d[0].tt)/146,200);c=d[f];g=d[f+1];var l=c.a.mean(g.a);f=Ca(a.tt-c.tt,c.r,c.v,l);d=Eb(a.tt-c.tt,c.v,l);h=Ca(a.tt-g.tt,g.r,g.v,l);g=Eb(a.tt-g.tt,g.v,l);l=(a.tt-c.tt)/146;c=f.mul(1-l).add(h.mul(l));d=d.mul(1-l).add(g.mul(l))}else{var k=
a.tt<na[0][0]?kc(na[0],a.tt,-146):kc(na[50],a.tt,146);c=k.grav.r;d=k.grav.v;k=k.bary}b&&(k||(k=new Da(a.tt)),c=c.sub(k.Sun.r),d=d.sub(k.Sun.v));return new I(c.x,c.y,c.z,d.x,d.y,d.z,a)}function kb(a,b){for(var c=a.tt+18262.5,d=[0,b.al[0]+c*b.al[1],0,0,0,0],f=$jscomp.makeIterator(b.a),g=f.next();!g.done;g=f.next()){var h=$jscomp.makeIterator(g.value);g=h.next().value;var l=h.next().value;h=h.next().value;d[0]+=g*Math.cos(l+c*h)}f=$jscomp.makeIterator(b.l);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),
g=h.next().value,l=h.next().value,h=h.next().value,d[1]+=g*Math.sin(l+c*h);d[1]%=U;0>d[1]&&(d[1]+=U);f=$jscomp.makeIterator(b.z);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),g=h.next().value,l=h.next().value,h=h.next().value,l+=c*h,d[2]+=g*Math.cos(l),d[3]+=g*Math.sin(l);f=$jscomp.makeIterator(b.zeta);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),g=h.next().value,l=h.next().value,h=h.next().value,l+=c*h,d[4]+=g*Math.cos(l),d[5]+=g*Math.sin(l);f=d[0];h=d[1];
g=d[2];l=d[3];c=d[4];d=d[5];var k=Math.sqrt(b.mu/(f*f*f));b=h+g*Math.sin(h)-l*Math.cos(h);do{var n=Math.cos(b);var p=Math.sin(b);n=(h-b+g*p-l*n)/(1-g*n-l*p);b+=n}while(1E-12<=Math.abs(n));n=Math.cos(b);p=Math.sin(b);h=l*n-g*p;var q=-g*n-l*p,t=1/(1+q),y=1/(1+Math.sqrt(1-g*g-l*l));b=f*(n-g-y*l*h);h=f*(p-l+y*g*h);l=k*t*f*(-p-y*l*q);f=k*t*f*(+n+y*g*q);g=2*Math.sqrt(1-c*c-d*d);k=1-2*d*d;n=1-2*c*c;p=2*d*c;a=new I(b*k+h*p,b*p+h*n,(c*h-b*d)*g,l*k+f*p,l*p+f*n,(c*f-l*d)*g,a);return Ea(rd,a)}function Z(a,b){b=
v(b);if(a in M)return Aa(M[a],b);if(a===m.Pluto)return a=Hb(b,!0),new E(a.x,a.y,a.z,b);if(a===m.Sun)return new E(0,0,0,b);if(a===m.Moon){a=Aa(M.Earth,b);var c=Y(b);return new E(a.x+c.x,a.y+c.y,a.z+c.z,b)}if(a===m.EMB)return a=Aa(M.Earth,b),c=Y(b),new E(a.x+c.x/82.30056,a.y+c.y/82.30056,a.z+c.z/82.30056,b);if(a===m.SSB)return a=new E(0,0,0,b),jb(a,b,m.Jupiter,2.825345909524226E-7),jb(a,b,m.Saturn,8.459715185680659E-8),jb(a,b,m.Uranus,1.292024916781969E-8),jb(a,b,m.Neptune,1.524358900784276E-8),a;if(c=
ka(a))return a=new Ba(c.dec,15*c.ra,c.dist),lb(a,b);throw'HelioVector: Unknown body "'+a+'"';}function oa(a,b){var c=ka(a);if(c)return c.dist;b=v(b);return a in M?ma(M[a][2],b.tt/365250,!1):Z(a,b).Length()}function lc(a,b){for(var c=b,d=0,f=0;10>f;++f){var g=a(c);d=g.Length()/e.C_AUDAY;if(1<d)throw"Object is too distant for light-travel solver.";var h=b.AddDays(-d);d=Math.abs(h.tt-c.tt);if(1E-9>d)return g;c=h}throw"Light-travel time solver did not converge: dt = "+d;}function mc(a,b,c,d){A(d);a=v(a);
if(ka(c)){c=Z(c,a);if(d)return b=mb(b,a),d=new E(c.x-b.x,c.y-b.y,c.z-b.z,a),c=e.C_AUDAY/d.Length(),new E(d.x+b.vx/c,d.y+b.vy/c,d.z+b.vz/c,a);b=Z(b,a);return new E(c.x-b.x,c.y-b.y,c.z-b.z,a)}var f=d?new E(0,0,0,a):Z(b,a);var g=new nc(b,c,d,f);return lc(function(h){return g.Position(h)},a)}function W(a,b,c){A(c);b=v(b);switch(a){case m.Earth:return new E(0,0,0,b);case m.Moon:return Y(b);default:return a=mc(b,m.Earth,a,c),a.t=b,a}}function pa(a,b){return new I(a.r.x,a.r.y,a.r.z,a.v.x,a.v.y,a.v.z,b)}
function mb(a,b){b=v(b);switch(a){case m.Sun:return new I(0,0,0,0,0,0,b);case m.SSB:return a=new Da(b.tt),new I(-a.Sun.r.x,-a.Sun.r.y,-a.Sun.r.z,-a.Sun.v.x,-a.Sun.v.y,-a.Sun.v.z,b);case m.Mercury:case m.Venus:case m.Earth:case m.Mars:case m.Jupiter:case m.Saturn:case m.Uranus:case m.Neptune:return a=Sa(M[a],b.tt),pa(a,b);case m.Pluto:return Hb(b,!0);case m.Moon:case m.EMB:var c=Sa(M.Earth,b.tt);a=a==m.Moon?Ra(b):Bb(b);return new I(a.x+c.r.x,a.y+c.r.y,a.z+c.r.z,a.vx+c.v.x,a.vy+c.v.y,a.vz+c.v.z,b);
default:if(ka(a))return a=Z(a,b),new I(a.x,a.y,a.z,0,0,0,b);throw'HelioState: Unsupported body "'+a+'"';}}function sd(a,b,c,d,f){var g=(f+c)/2-d;c=(f-c)/2;if(0==g){if(0==c)return null;d=-d/c;if(-1>d||1<d)return null}else{d=c*c-4*g*d;if(0>=d)return null;f=Math.sqrt(d);d=(-c+f)/(2*g);f=(-c-f)/(2*g);if(-1<=d&&1>=d){if(-1<=f&&1>=f)return null}else if(-1<=f&&1>=f)d=f;else return null}return{t:a+d*b,df_dt:(2*g*d+c)/b}}function K(a,b,c,d){var f=w(d&&d.dt_tolerance_seconds||1);f=Math.abs(f/86400);var g=d&&
d.init_f1||a(b),h=d&&d.init_f2||a(c),l=NaN,k=0;d=d&&d.iter_limit||20;for(var n=!0;;){if(++k>d)throw"Excessive iteration in Search()";var p=new O(b.ut+.5*(c.ut-b.ut)),q=p.ut-b.ut;if(Math.abs(q)<f)return p;n?l=a(p):n=!0;var t=sd(p.ut,c.ut-p.ut,g,l,h);if(t){var y=v(t.t),x=a(y);if(0!==t.df_dt){if(Math.abs(x/t.df_dt)<f)return y;t=1.2*Math.abs(x/t.df_dt);if(t<q/10&&(q=y.AddDays(-t),y=y.AddDays(+t),0>(q.ut-b.ut)*(q.ut-c.ut)&&0>(y.ut-b.ut)*(y.ut-c.ut))){t=a(q);var z=a(y);if(0>t&&0<=z){g=t;h=z;b=q;c=y;l=x;
n=!1;continue}}}}if(0>g&&0<=l)c=p,h=l;else if(0>l&&0<=h)b=p,g=l;else return null}}function Fa(a){for(;-180>=a;)a+=360;for(;180<a;)a-=360;return a}function Ga(a){for(;0>a;)a+=360;for(;360<=a;)a-=360;return a}function oc(a,b,c){w(a);w(c);b=v(b);c=b.AddDays(c);return K(function(d){d=fc(d);return Fa(d.elon-a)},b,c,{dt_tolerance_seconds:.01})}function Jb(a,b,c){if(a===m.Earth||b===m.Earth)throw"The Earth does not have a longitude as seen from itself.";c=v(c);a=W(a,c,!1);a=Qa(a);b=W(b,c,!1);b=Qa(b);return Ga(a.elon-
b.elon)}function Ha(a,b){if(a==m.Earth)throw"The Earth does not have an angle as seen from itself.";var c=v(b);b=W(m.Sun,c,!0);a=W(a,c,!0);return N(b,a)}function qa(a,b){if(a===m.Sun)throw"Cannot calculate heliocentric longitude of the Sun.";a=Z(a,b);return Qa(a).elon}function nb(a,b){if(a===m.Earth)throw"The illumination of the Earth is not defined.";var c=v(b),d=Aa(M.Earth,c);if(a===m.Sun){var f=new E(-d.x,-d.y,-d.z,c);b=new E(0,0,0,c);d=0}else a===m.Moon?(f=Y(c),b=new E(d.x+f.x,d.y+f.y,d.z+f.z,
c)):(b=Z(a,b),f=new E(b.x-d.x,b.y-d.y,b.z-d.z,c)),d=N(f,b);var g=f.Length(),h=b.Length();if(a===m.Sun)var l=td+5*Math.log10(g);else if(a===m.Moon)a=d*e.DEG2RAD,l=a*a,a=-12.717+1.49*Math.abs(a)+.0431*l*l,l=a+=5*Math.log10(g/(385000.6/e.KM_PER_AU)*h);else if(a===m.Saturn){var k=d;a=Qa(f);l=28.06*e.DEG2RAD;var n=e.DEG2RAD*a.elat;a=Math.asin(Math.sin(n)*Math.cos(l)-Math.cos(n)*Math.sin(l)*Math.sin(e.DEG2RAD*a.elon-e.DEG2RAD*(169.51+3.82E-5*c.tt)));l=Math.sin(Math.abs(a));k=-9+.044*k+l*(-2.6+1.2*l)+5*
Math.log10(h*g);a*=e.RAD2DEG;l=k;k=a}else{var p=n=l=0;switch(a){case m.Mercury:a=-.6;l=4.98;n=-4.88;p=3.02;break;case m.Venus:163.6>d?(a=-4.47,l=1.03,n=.57,p=.13):(a=.98,l=-1.02);break;case m.Mars:a=-1.52;l=1.6;break;case m.Jupiter:a=-9.4;l=.5;break;case m.Uranus:a=-7.19;l=.25;break;case m.Neptune:a=-6.87;break;case m.Pluto:a=-1;l=4;break;default:throw"VisualMagnitude: unsupported body "+a;}var q=d/100;l=a+q*(l+q*(n+q*p))+5*Math.log10(h*g)}return new pc(c,l,d,h,g,f,b,k)}function Va(a){if(a===m.Earth)throw"The Earth does not have a synodic period as seen from itself.";
if(a===m.Moon)return 29.530588;var b=aa[a];if(!b)throw"Not a valid planet name: "+a;a=aa.Earth.OrbitalPeriod;return Math.abs(a/(a/b.OrbitalPeriod-1))}function Ia(a,b,c){function d(n){var p=qa(a,n);n=qa(m.Earth,n);return Fa(g*(n-p)-b)}w(b);var f=aa[a];if(!f)throw"Cannot search relative longitude because body is not a planet: "+a;if(a===m.Earth)throw"Cannot search relative longitude for the Earth (it is always 0)";var g=f.OrbitalPeriod>aa.Earth.OrbitalPeriod?1:-1;f=Va(a);c=v(c);var h=d(c);0<h&&(h-=
360);for(var l=0;100>l;++l){var k=-h/360*f;c=c.AddDays(k);if(1>86400*Math.abs(k))return c;k=h;h=d(c);30>Math.abs(k)&&k!==h&&(k/=k-h,.5<k&&2>k&&(f*=k))}throw"Relative longitude search failed to converge for "+a+" near "+c.toString()+" (error_angle = "+h+").";}function Kb(a){return Jb(m.Moon,m.Sun,a)}function Wa(a,b,c){function d(l){l=Kb(l);return Fa(l-a)}w(a);w(c);b=v(b);var f=d(b);if(0>c){0>f&&(f+=360);var g=-(29.530588*f)/360;f=g+1.5;if(f<c)return null;var h=Math.max(c,g-1.5)}else{0<f&&(f-=360);
g=-(29.530588*f)/360;h=g-1.5;if(h>c)return null;f=Math.min(c,g+1.5)}c=b.AddDays(h);b=b.AddDays(f);return K(d,c,b,{dt_tolerance_seconds:.1})}function qc(a){var b=Kb(a);b=(Math.floor(b/90)+1)%4;a=Wa(90*b,a,10);if(!a)throw"Cannot find moon quarter";return new rc(b,a)}function sc(a){if(!Number.isFinite(a)||-500>a||1E5<a)throw"Invalid elevation: "+a;if(11E3>=a){var b=288.15-.0065*a;a=101325*Math.pow(288.15/b,-5.25577)}else 2E4>=a?(b=216.65,a=22632*Math.exp(-1.5768832E-4*(a-11E3))):(b=216.65+.001*(a-2E4),
a=5474.87*Math.pow(216.65/b,34.16319));return new tc(a,b,a/b/(101325/288.15))}function Lb(a,b,c,d,f,g,h){if(0>g&&0<=h)return new ud(d,f,g,h);if(0<=g&&0>h)return null;if(17<a)throw"Excessive recursion in rise/set ascent search.";var l=f.ut-d.ut;if(1>86400*l||Math.min(Math.abs(g),Math.abs(h))>l/2*c)return null;l=new O((d.ut+f.ut)/2);var k=b(l);return Lb(1+a,b,c,d,l,g,k)||Lb(1+a,b,c,l,f,k,h)}function vd(a,b){if(-90>b||90<b)throw"Invalid geographic latitude: "+b;switch(a){case m.Moon:a=4.5;var c=8.2;
break;case m.Sun:a=.8;c=.5;break;case m.Mercury:a=-1.6;c=1;break;case m.Venus:a=-.8;c=.6;break;case m.Mars:a=-.5;c=.4;break;case m.Jupiter:case m.Saturn:case m.Uranus:case m.Neptune:case m.Pluto:a=-.2;c=.2;break;case m.Star1:case m.Star2:case m.Star3:case m.Star4:case m.Star5:case m.Star6:case m.Star7:case m.Star8:a=-.008;c=.008;break;default:throw"Body not allowed for altitude search: "+a;}b*=e.DEG2RAD;return Math.abs((360.98564540070413-a)*Math.cos(b))+Math.abs(c*Math.sin(b))}function uc(a,b,c,
d,f,g,h){function l(x){var z=Pa(a,x,b,!0,!0);x=hb(x,b,z.ra,z.dec).altitude+e.RAD2DEG*Math.asin(g/z.dist);return c*(x-h)}za(b);w(f);w(g);w(h);if(-90>h||90<h)throw"Invalid target altitude angle: "+h;for(var k=vd(a,b.latitude),n=d=v(d),p=d,q=l(n),t=q;;){0>f?(n=p.AddDays(-.42),q=l(n)):(p=n.AddDays(.42),t=l(p));var y=Lb(0,l,k,n,p,q,t);if(y){if(k=K(l,y.tx,y.ty,{dt_tolerance_seconds:.1,init_f1:y.ax,init_f2:y.ay})){if(0>f){if(k.ut<d.ut+f)return null}else if(k.ut>d.ut+f)return null;return k}throw"Rise/set search failed after finding ascent: t1="+
n+", t2="+p+", a1="+q+", a2="+t;}if(0>f){if(n.ut<d.ut+f)return null;p=n;t=q}else{if(p.ut>d.ut+f)return null;n=p;q=t}}}function vc(a,b){b=v(b);var c=Jb(a,m.Sun,b);if(180<c){var d="morning";c=360-c}else d="evening";a=Ha(a,b);return new wc(b,d,a,c)}function xc(a){function b(l){var k=l.AddDays(-5E-4);l=l.AddDays(5E-4);k=ea(k).distance_au;return(ea(l).distance_au-k)/.001}function c(l){return-b(l)}a=v(a);for(var d=b(a),f=0;59.061176>5*f;++f){var g=a.AddDays(5),h=b(g);if(0>=d*h){if(0>d||0<h){a=K(b,a,g,{init_f1:d,
init_f2:h});if(!a)throw"SearchLunarApsis INTERNAL ERROR: perigee search failed!";d=ea(a).distance_au;return new Xa(a,0,d)}if(0<d||0>h){a=K(c,a,g,{init_f1:-d,init_f2:-h});if(!a)throw"SearchLunarApsis INTERNAL ERROR: apogee search failed!";d=ea(a).distance_au;return new Xa(a,1,d)}throw"SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!";}a=g;d=h}throw"SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date.";}function yc(a,b,c,d){for(var f=b===Ja.Apocenter?
1:-1;;){d/=9;if(d<1/1440)return c=c.AddDays(d/2),a=oa(a,c),new Xa(c,b,a);for(var g=-1,h=0,l=0;10>l;++l){var k=c.AddDays(l*d);k=f*oa(a,k);if(0==l||k>h)g=l,h=k}c=c.AddDays((g-1)*d);d*=2}}function wd(a,b){var c=b.AddDays(-30/360*aa[a].OrbitalPeriod),d=b.AddDays(.75*aa[a].OrbitalPeriod),f=c,g=c,h=-1,l=-1;d=(d.ut-c.ut)/99;for(var k=0;100>k;++k){var n=c.AddDays(k*d),p=oa(a,n);0===k?l=h=p:(p>l&&(l=p,g=n),p<h&&(h=p,f=n))}c=yc(a,0,f.AddDays(-2*d),4*d);a=yc(a,1,g.AddDays(-2*d),4*d);if(c.time.tt>=b.tt)return a.time.tt>=
b.tt&&a.time.tt<c.time.tt?a:c;if(a.time.tt>=b.tt)return a;throw"Internal error: failed to find Neptune apsis.";}function zc(a,b){function c(p){var q=p.AddDays(-5E-4);p=p.AddDays(5E-4);q=oa(a,q);return(oa(a,p)-q)/.001}function d(p){return-c(p)}b=v(b);if(a===m.Neptune||a===m.Pluto)return wd(a,b);for(var f=aa[a].OrbitalPeriod,g=f/6,h=c(b),l=0;l*g<2*f;++l){var k=b.AddDays(g),n=c(k);if(0>=h*n){f=g=void 0;if(0>h||0<n)g=c,f=Ja.Pericenter;else if(0<h||0>n)g=d,f=Ja.Apocenter;else throw"Internal error with slopes in SearchPlanetApsis";
b=K(g,b,k);if(!b)throw"Failed to find slope transition in planetary apsis search.";h=oa(a,b);return new Xa(b,f,h)}b=k;h=n}throw"Internal error: should have found planetary apsis within 2 orbital periods.";}function Ka(a){return new J([[a.rot[0][0],a.rot[1][0],a.rot[2][0]],[a.rot[0][1],a.rot[1][1],a.rot[2][1]],[a.rot[0][2],a.rot[1][2],a.rot[2][2]]])}function ja(a,b){return new J([[b.rot[0][0]*a.rot[0][0]+b.rot[1][0]*a.rot[0][1]+b.rot[2][0]*a.rot[0][2],b.rot[0][1]*a.rot[0][0]+b.rot[1][1]*a.rot[0][1]+
b.rot[2][1]*a.rot[0][2],b.rot[0][2]*a.rot[0][0]+b.rot[1][2]*a.rot[0][1]+b.rot[2][2]*a.rot[0][2]],[b.rot[0][0]*a.rot[1][0]+b.rot[1][0]*a.rot[1][1]+b.rot[2][0]*a.rot[1][2],b.rot[0][1]*a.rot[1][0]+b.rot[1][1]*a.rot[1][1]+b.rot[2][1]*a.rot[1][2],b.rot[0][2]*a.rot[1][0]+b.rot[1][2]*a.rot[1][1]+b.rot[2][2]*a.rot[1][2]],[b.rot[0][0]*a.rot[2][0]+b.rot[1][0]*a.rot[2][1]+b.rot[2][0]*a.rot[2][2],b.rot[0][1]*a.rot[2][0]+b.rot[1][1]*a.rot[2][1]+b.rot[2][1]*a.rot[2][2],b.rot[0][2]*a.rot[2][0]+b.rot[1][2]*a.rot[2][1]+
b.rot[2][2]*a.rot[2][2]]])}function lb(a,b){b=v(b);var c=a.lat*e.DEG2RAD,d=a.lon*e.DEG2RAD,f=a.dist*Math.cos(c);return new E(f*Math.cos(d),f*Math.sin(d),a.dist*Math.sin(c),b)}function Mb(a){var b=Nb(a);return new gb(b.lon/15,b.lat,b.dist,a)}function Nb(a){var b=a.x*a.x+a.y*a.y,c=Math.sqrt(b+a.z*a.z);if(0===b){if(0===a.z)throw"Zero-length vector not allowed.";var d=0;a=0>a.z?-90:90}else d=e.RAD2DEG*Math.atan2(a.y,a.x),0>d&&(d+=360),a=e.RAD2DEG*Math.atan2(a.z,Math.sqrt(b));return new Ba(a,d,c)}function Ac(a){a=
360-a;360<=a?a-=360:0>a&&(a+=360);return a}function Oa(a,b){w(b);if(-90>b||90<b)return 0;if("normal"===a||"jplhor"===a){var c=b;-1>c&&(c=-1);c=1.02/Math.tan((c+10.3/(c+5.11))*e.DEG2RAD)/60;"normal"===a&&-1>b&&(c*=(b+90)/89)}else{if(a)throw"Invalid refraction option: "+a;c=0}return c}function Bc(a,b){if(-90>b||90<b)return 0;for(var c=b-Oa(a,b);;){var d=c+Oa(a,c)-b;if(1E-14>Math.abs(d))return c-b;c-=d}}function Ya(a,b){return new E(a.rot[0][0]*b.x+a.rot[1][0]*b.y+a.rot[2][0]*b.z,a.rot[0][1]*b.x+a.rot[1][1]*
b.y+a.rot[2][1]*b.z,a.rot[0][2]*b.x+a.rot[1][2]*b.y+a.rot[2][2]*b.z,b.t)}function Ea(a,b){return new I(a.rot[0][0]*b.x+a.rot[1][0]*b.y+a.rot[2][0]*b.z,a.rot[0][1]*b.x+a.rot[1][1]*b.y+a.rot[2][1]*b.z,a.rot[0][2]*b.x+a.rot[1][2]*b.y+a.rot[2][2]*b.z,a.rot[0][0]*b.vx+a.rot[1][0]*b.vy+a.rot[2][0]*b.vz,a.rot[0][1]*b.vx+a.rot[1][1]*b.vy+a.rot[2][1]*b.vz,a.rot[0][2]*b.vx+a.rot[1][2]*b.vy+a.rot[2][2]*b.vz,b.t)}function Cc(){return new J([[1,0,0],[0,.9174821430670688,-.3977769691083922],[0,.3977769691083922,
.9174821430670688]])}function ob(a){a=v(a);var b=Ma(a,F.From2000);a=Na(a,F.From2000);return ja(b,a)}function pb(a){a=v(a);var b=Na(a,F.Into2000);a=Ma(a,F.Into2000);return ja(b,a)}function Ob(a,b){a=v(a);var c=Math.sin(b.latitude*e.DEG2RAD),d=Math.cos(b.latitude*e.DEG2RAD),f=Math.sin(b.longitude*e.DEG2RAD),g=Math.cos(b.longitude*e.DEG2RAD);b=[d*g,d*f,c];c=[-c*g,-c*f,d];f=[f,-g,0];a=-15*ca(a);b=ya(a,b);c=ya(a,c);a=ya(a,f);return new J([[c[0],a[0],b[0]],[c[1],a[1],b[1]],[c[2],a[2],b[2]]])}function Dc(a,
b){a=Ob(a,b);return Ka(a)}function Ec(a,b){a=v(a);b=Dc(a,b);a=pb(a);return ja(b,a)}function Fc(a){a=pb(a);var b=Cc();return ja(a,b)}function Gc(a){a=Fc(a);return Ka(a)}function Hc(a,b){a=v(a);var c=Gc(a);a=Ob(a,b);return ja(c,a)}function Ic(a){var b=da(v(a)).tobl*e.DEG2RAD;a=Math.cos(b);b=Math.sin(b);return new J([[1,0,0],[0,+a,+b],[0,-b,+a]])}function Jc(a){var b=da(v(a)).tobl*e.DEG2RAD;a=Math.cos(b);b=Math.sin(b);return new J([[1,0,0],[0,+a,-b],[0,+b,+a]])}function Za(a,b,c,d){var f=(d.x*c.x+d.y*
c.y+d.z*c.z)/(d.x*d.x+d.y*d.y+d.z*d.z);return new xd(b,f,e.KM_PER_AU*Math.hypot(f*d.x-c.x,f*d.y-c.y,f*d.z-c.z),695700-(1+f)*(695700-a),-695700+(1+f)*(695700+a),c,d)}function qb(a){var b=W(m.Sun,a,!0);b=new E(-b.x,-b.y,-b.z,b.t);var c=Y(a);return Za(6459,a,c,b)}function Kc(a){var b=W(m.Sun,a,!0),c=Y(a),d=new E(-c.x,-c.y,-c.z,c.t);c.x-=b.x;c.y-=b.y;c.z-=b.z;return Za(1737.4,a,d,c)}function Pb(a,b){var c=cc(a,b);b=W(m.Sun,a,!0);var d=Y(a);c=new E(c[0]-d.x,c[1]-d.y,c[2]-d.z,a);d.x-=b.x;d.y-=b.y;d.z-=
b.z;return Za(1737.4,a,c,d)}function rb(a,b,c){a=W(a,c,!0);var d=W(m.Sun,c,!0),f=new E(a.x-d.x,a.y-d.y,a.z-d.z,c);d.x=-a.x;d.y=-a.y;d.z=-a.z;return Za(b,c,d,f)}function Qb(a,b){var c=1/86400,d=b.AddDays(-c);b=b.AddDays(+c);d=a(d);return(a(b).r-d.r)/c}function yd(a){var b=a.AddDays(-.03);a=a.AddDays(.03);b=K(function(c){return Qb(qb,c)},b,a);if(!b)throw"Failed to find peak Earth shadow time.";return qb(b)}function zd(a){var b=a.AddDays(-.03);a=a.AddDays(.03);b=K(function(c){return Qb(Kc,c)},b,a);if(!b)throw"Failed to find peak Moon shadow time.";
return Kc(b)}function Ad(a,b,c){var d=c.AddDays(-1);c=c.AddDays(1);d=K(function(f){var g=1/86400,h=rb(a,b,f.AddDays(-g));return(rb(a,b,f.AddDays(+g)).r-h.r)/g},d,c);if(!d)throw"Failed to find peak planet shadow time.";return rb(a,b,d)}function Bd(a,b){function c(g){return Pb(g,b)}var d=a.AddDays(-.2),f=a.AddDays(.2);d=K(function(g){return Qb(c,g)},d,f);if(!d)throw"PeakLocalMoonShadow: search failure for search_center_time = "+a;return Pb(d,b)}function Rb(a,b,c){var d=c/1440;c=a.AddDays(-d);d=a.AddDays(+d);
c=K(function(f){return-(qb(f).r-b)},c,a);a=K(function(f){return+(qb(f).r-b)},a,d);if(!c||!a)throw"Failed to find shadow semiduration";return 720*(a.ut-c.ut)}function Sb(a){a=ea(a);return e.RAD2DEG*a.geo_eclip_lat}function Lc(a,b,c){if(0>=a)throw"Radius of first disc must be positive.";if(0>=b)throw"Radius of second disc must be positive.";if(0>c)throw"Distance between discs is not allowed to be negative.";if(c>=a+b)return 0;if(0==c)return a<=b?1:b*b/(a*a);var d=(a*a-b*b+c*c)/(2*c),f=a*a-d*d;if(0>=
f)return a<=b?1:b*b/(a*a);f=Math.sqrt(f);return(a*a*Math.acos(d/a)-d*f+(b*b*Math.acos((c-d)/b)-(c-d)*f))/(Math.PI*a*a)}function Mc(a,b){var c=new E(a.x+b.x,a.y+b.y,a.z+b.z,a.t);a=Math.asin(Nc/c.Length());var d=Math.asin(Cd/b.Length());b=N(b,c);b=Lc(a,d,b*e.DEG2RAD);return Math.min(.9999,b)}function Oc(a){a=v(a);for(var b=0;12>b;++b){var c=Wa(180,a,40);if(!c)throw"Cannot find full moon.";a=Sb(c);if(1.8>Math.abs(a)&&(a=yd(c),a.r<a.p+1737.4)){b=S.Penumbral;var d=c=0,f=0,g=Rb(a.time,a.p+1737.4,200);a.r<
a.k+1737.4&&(b=S.Partial,f=Rb(a.time,a.k+1737.4,g),a.r+1737.4<a.k?(b=S.Total,c=1,d=Rb(a.time,a.k-1737.4,f)):c=Lc(1737.4,a.k,a.r));return new Pc(b,c,a.time,g,f,d)}a=c.AddDays(10)}throw"Failed to find lunar eclipse within 12 full moons.";}function Qc(a){a=v(a);var b;for(b=0;12>b;++b){var c=Wa(0,a,40);if(!c)throw"Cannot find new moon";a=Sb(c);if(1.8>Math.abs(a)&&(a=zd(c),a.r<a.p+6371)){var d=void 0,f=void 0,g=S.Partial;b=a.time;c=a.r;var h=ob(a.time),l=Ya(h,a.dir),k=Ya(h,a.target);l.x*=e.KM_PER_AU;l.y*=
e.KM_PER_AU;l.z*=e.KM_PER_AU/.996647180302104;k.x*=e.KM_PER_AU;k.y*=e.KM_PER_AU;k.z*=e.KM_PER_AU/.996647180302104;var n=l.x*l.x+l.y*l.y+l.z*l.z,p=-2*(l.x*k.x+l.y*k.y+l.z*k.z),q=p*p-4*n*(k.x*k.x+k.y*k.y+k.z*k.z-4.068062648825956E7);if(0<q){f=(-p-Math.sqrt(q))/(2*n);g=f*l.x-k.x;n=f*l.y-k.y;l=.996647180302104*(f*l.z-k.z);f=.9933056020041345*Math.hypot(g,n);f=0==f?0<l?90:-90:e.RAD2DEG*Math.atan(l/f);d=ca(b);d=(e.RAD2DEG*Math.atan2(n,g)-15*d)%360;-180>=d?d+=360:180<d&&(d-=360);h=Ka(h);l=new E(g/e.KM_PER_AU,
n/e.KM_PER_AU,l/e.KM_PER_AU,a.time);l=Ya(h,l);l.x+=a.target.x;l.y+=a.target.y;l.z+=a.target.z;h=Za(1736,a.time,l,a.dir);if(1E-9<h.r||0>h.r)throw"Unexpected shadow distance from geoid intersection = "+h.r;g=.014<h.k?S.Total:S.Annular;a=g===S.Total?1:Mc(a.dir,l)}else a=void 0;return new Rc(g,a,b,c,f,d)}a=c.AddDays(10)}throw"Failed to find solar eclipse within 12 full moons.";}function Sc(a){return a.p-a.r}function Tc(a){return Math.abs(a.k)-a.r}function sb(a,b,c,d,f){d=K(function(g){g=Pb(g,a);return b*
c(g)},d,f);if(!d)throw"Local eclipse transition search failed.";return Uc(a,d)}function Uc(a,b){var c=Pa(m.Sun,b,a,!0,!0);a=hb(b,a,c.ra,c.dec,"normal").altitude;return new Vc(b,a)}function Wc(a,b){a=v(a);for(za(b);;){a=Wa(0,a,40);if(!a)throw"Cannot find next new moon";var c=Sb(a);if(1.8>Math.abs(c)){var d=Bd(a,b);if(d.r<d.p){var f=c=void 0;var g=b;var h=Uc(g,d.time),l=d.time.AddDays(-.2),k=d.time.AddDays(.2),n=sb(g,1,Sc,l,d.time),p=sb(g,-1,Sc,d.time,k);d.r<Math.abs(d.k)?(l=d.time.AddDays(-.01),k=
d.time.AddDays(.01),f=sb(g,1,Tc,l,d.time),c=sb(g,-1,Tc,d.time,k),g=.014<d.k?S.Total:S.Annular):g=S.Partial;d=g===S.Total?1:Mc(d.dir,d.target);c=new Xc(g,d,n,f,h,c,p);if(0<c.partial_begin.altitude||0<c.partial_end.altitude)return c}}a=a.AddDays(10)}}function Yc(a,b,c,d,f){c=K(function(g){g=rb(a,b,g);return f*(g.r-g.p)},c,d);if(!c)throw"Planet transit boundary search failed";return c}function Zc(a,b){b=v(b);switch(a){case m.Mercury:var c=2439.7;break;case m.Venus:c=6051.8;break;default:throw"Invalid body: "+
a;}for(;;){var d=Ia(a,0,b);if(.4>Ha(a,d)&&(b=Ad(a,c,d),b.r<b.p)){d=b.time.AddDays(-1);d=Yc(a,c,d,b.time,-1);var f=b.time.AddDays(1);c=Yc(a,c,b.time,f,1);a=60*Ha(a,b.time);return new $c(d,b.time,c,a)}b=d.AddDays(10)}}function ad(a){var b=v(a),c=ib(b);for(a={};;a={$jscomp$loop$prop$kind$33:a.$jscomp$loop$prop$kind$33}){var d=b.AddDays(10),f=ib(d);if(0>=c.lat*f.lat){a.$jscomp$loop$prop$kind$33=f.lat>c.lat?ra.Ascending:ra.Descending;b=K(function(g){return function(h){return g.$jscomp$loop$prop$kind$33*
ib(h).lat}}(a),b,d);if(!b)throw"Could not find moon node.";return new bd(a.$jscomp$loop$prop$kind$33,b)}b=d;c=f}}function cd(a,b,c,d,f){if(1>a||5<a)throw"Invalid lagrange point "+a;if(!Number.isFinite(c)||0>=c)throw"Major mass must be a positive number.";if(!Number.isFinite(f)||0>=f)throw"Minor mass must be a negative number.";var g=d.x-b.x,h=d.y-b.y,l=d.z-b.z,k=g*g+h*h+l*l,n=Math.sqrt(k),p=d.vx-b.vx,q=d.vy-b.vy;d=d.vz-b.vz;if(4===a||5===a){k=h*d-l*q;c=l*p-g*d;var t=g*q-h*p,y=c*l-t*h;t=t*g-k*l;k=
k*h-c*g;c=Math.sqrt(y*y+t*t+k*k);y/=c;t/=c;k/=c;g/=n;h/=n;l/=n;a=4==a?.8660254037844386:-.8660254037844386;c=.5*g+a*y;f=.5*h+a*t;var x=.5*l+a*k,z=p*g+q*h+d*l;p=p*y+q*t+d*k;b=new I(n*c,n*f,n*x,z*c+p*(.5*y-a*g),z*f+p*(.5*t-a*h),z*x+p*(.5*k-a*l),b.t)}else{y=f/(c+f)*-n;t=c/(c+f)*+n;k=(c+f)/(k*n);if(1===a||2===a)x=c/(c+f)*Math.cbrt(f/(3*c)),c=-c,1==a?(x=1-x,a=+f):(x=1+x,a=-f);else if(3===a)x=(7/12*f-c)/(f+c),c=+c,a=+f;else throw"Invalid Langrage point "+a+". Must be an integer 1..5.";f=n*x-y;do x=f-y,
z=f-t,x=(k*f+c/(x*x)+a/(z*z))/(k-2*c/(x*x*x)-2*a/(z*z*z)),f-=x;while(1E-14<Math.abs(x/n));x=(f-y)/n;b=new I(x*g,x*h,x*l,x*p,x*q,x*d,b.t)}return b}Object.defineProperty(e,"__esModule",{value:!0});e.GeoEmbState=e.GeoMoonState=e.EclipticGeoMoon=e.GeoMoon=e.Ecliptic=e.ObserverGravity=e.VectorObserver=e.ObserverState=e.ObserverVector=e.Equator=e.SunPosition=e.Observer=e.Horizon=e.EclipticCoordinates=e.HorizontalCoordinates=e.MakeRotation=e.RotationMatrix=e.EquatorialCoordinates=e.Spherical=e.StateVector=
e.Vector=e.SiderealTime=e.Libration=e.LibrationInfo=e.CalcMoonCount=e.e_tilt=e.MakeTime=e.AstroTime=e.SetDeltaTFunction=e.DeltaT_JplHorizons=e.DeltaT_EspenakMeeus=e.PlanetOrbitalPeriod=e.DefineStar=e.Body=e.AngleBetween=e.MassProduct=e.CALLISTO_RADIUS_KM=e.GANYMEDE_RADIUS_KM=e.EUROPA_RADIUS_KM=e.IO_RADIUS_KM=e.JUPITER_MEAN_RADIUS_KM=e.JUPITER_POLAR_RADIUS_KM=e.JUPITER_EQUATORIAL_RADIUS_KM=e.RAD2HOUR=e.RAD2DEG=e.HOUR2RAD=e.DEG2RAD=e.AU_PER_LY=e.KM_PER_AU=e.C_AUDAY=void 0;e.VectorFromHorizon=e.HorizonFromVector=
e.SphereFromVector=e.EquatorFromVector=e.VectorFromSphere=e.Pivot=e.IdentityMatrix=e.CombineRotation=e.InverseRotation=e.NextPlanetApsis=e.SearchPlanetApsis=e.NextLunarApsis=e.SearchLunarApsis=e.Apsis=e.ApsisKind=e.SearchPeakMagnitude=e.SearchMaxElongation=e.Elongation=e.ElongationEvent=e.Seasons=e.SeasonInfo=e.HourAngle=e.SearchHourAngle=e.HourAngleEvent=e.SearchAltitude=e.SearchRiseSet=e.Atmosphere=e.AtmosphereInfo=e.NextMoonQuarter=e.SearchMoonQuarter=e.MoonQuarter=e.SearchMoonPhase=e.MoonPhase=
e.SearchRelativeLongitude=e.Illumination=e.IlluminationInfo=e.EclipticLongitude=e.AngleFromSun=e.PairLongitude=e.SearchSunLongitude=e.Search=e.HelioState=e.BaryState=e.GeoVector=e.BackdatePosition=e.CorrectLightTravel=e.HelioDistance=e.HelioVector=e.JupiterMoons=e.JupiterMoonsInfo=void 0;e.GravitySimulator=e.LagrangePointFast=e.LagrangePoint=e.RotationAxis=e.AxisInfo=e.NextMoonNode=e.SearchMoonNode=e.NodeEventInfo=e.NodeEventKind=e.NextTransit=e.SearchTransit=e.TransitInfo=e.NextLocalSolarEclipse=
e.SearchLocalSolarEclipse=e.LocalSolarEclipseInfo=e.EclipseEvent=e.NextGlobalSolarEclipse=e.SearchGlobalSolarEclipse=e.NextLunarEclipse=e.GlobalSolarEclipseInfo=e.SearchLunarEclipse=e.LunarEclipseInfo=e.EclipseKind=e.Constellation=e.ConstellationInfo=e.Rotation_EQD_ECT=e.Rotation_ECT_EQD=e.Rotation_GAL_EQJ=e.Rotation_EQJ_GAL=e.Rotation_HOR_ECL=e.Rotation_ECL_HOR=e.Rotation_ECL_EQD=e.Rotation_EQD_ECL=e.Rotation_EQJ_HOR=e.Rotation_HOR_EQJ=e.Rotation_HOR_EQD=e.Rotation_EQD_HOR=e.Rotation_EQD_EQJ=e.Rotation_ECT_EQJ=
e.Rotation_EQJ_ECT=e.Rotation_EQJ_EQD=e.Rotation_ECL_EQJ=e.Rotation_EQJ_ECL=e.RotateState=e.RotateVector=e.InverseRefraction=e.Refraction=void 0;e.C_AUDAY=173.1446326846693;e.KM_PER_AU=1.4959787069098932E8;e.AU_PER_LY=63241.07708807546;e.DEG2RAD=.017453292519943295;e.HOUR2RAD=.26179938779914946;e.RAD2DEG=57.29577951308232;e.RAD2HOUR=3.819718634205488;e.JUPITER_EQUATORIAL_RADIUS_KM=71492;e.JUPITER_POLAR_RADIUS_KM=66854;e.JUPITER_MEAN_RADIUS_KM=69911;e.IO_RADIUS_KM=1821.6;e.EUROPA_RADIUS_KM=1560.8;
e.GANYMEDE_RADIUS_KM=2631.2;e.CALLISTO_RADIUS_KM=2410.3;var dd=new Date("2000-01-01T12:00:00Z"),U=2*Math.PI,ia=180/Math.PI*3600,td=-.17-5*Math.log10(648E3/Math.PI),Nc=695700/e.KM_PER_AU,pd=6378.1366/e.KM_PER_AU,Dd=1738.1/e.KM_PER_AU,Cd=1736/e.KM_PER_AU,Ed=34/60;e.MassProduct=C;e.AngleBetween=N;var m;(function(a){a.Sun="Sun";a.Moon="Moon";a.Mercury="Mercury";a.Venus="Venus";a.Earth="Earth";a.Mars="Mars";a.Jupiter="Jupiter";a.Saturn="Saturn";a.Uranus="Uranus";a.Neptune="Neptune";a.Pluto="Pluto";a.SSB=
"SSB";a.EMB="EMB";a.Star1="Star1";a.Star2="Star2";a.Star3="Star3";a.Star4="Star4";a.Star5="Star5";a.Star6="Star6";a.Star7="Star7";a.Star8="Star8"})(m=e.Body||(e.Body={}));var ld=[m.Star1,m.Star2,m.Star3,m.Star4,m.Star5,m.Star6,m.Star7,m.Star8],md=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];e.DefineStar=function(a,b,c,d){var f=T(a);if(!f)throw"Invalid star body: "+a;w(b);w(c);w(d);
if(0>b||24<=b)throw"Invalid right ascension for star: "+b;if(-90>c||90<c)throw"Invalid declination for star: "+c;if(1>d)throw"Invalid star distance: "+d;f.ra=b;f.dec=c;f.dist=d*e.AU_PER_LY};var F;(function(a){a[a.From2000=0]="From2000";a[a.Into2000=1]="Into2000"})(F||(F={}));var aa={Mercury:{OrbitalPeriod:87.969},Venus:{OrbitalPeriod:224.701},Earth:{OrbitalPeriod:365.256},Mars:{OrbitalPeriod:686.98},Jupiter:{OrbitalPeriod:4332.589},Saturn:{OrbitalPeriod:10759.22},Uranus:{OrbitalPeriod:30685.4},Neptune:{OrbitalPeriod:60189},
Pluto:{OrbitalPeriod:90560}};e.PlanetOrbitalPeriod=function(a){if(a in aa)return aa[a].OrbitalPeriod;throw"Unknown orbital period for: "+a;};var M={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[3.4561897E-4,.77930768443,130439.51570787099],[7.583476E-5,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,
26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[7.5775081E-4,6.08568821653,78263.70942472259],[1.9676525E-4,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[3.1866927E-4,1.58088495658,130439.51570787099],[7.963301E-5,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,
26087.9031415742],[9.9737713E-4,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[2.1921969E-4,2.77820093972,104351.61256629678],[4.354065E-5,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[4.4141826E-4,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[8.9891645E-4,5.30650047764,
20426.571092422],[5.477194E-5,4.41630661466,7860.4193924392],[3.455741E-5,2.6996444782,11790.6290886588],[2.372061E-5,2.99377542079,3930.2096962196],[1.317168E-5,5.18668228402,26.2983197998],[1.664146E-5,4.25018630147,1577.3435424478],[1.438387E-5,4.15745084182,9683.5945811164],[1.200521E-5,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[9.5617813E-4,2.4640651111,10213.285546211],[7.787201E-5,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[4.0107978E-4,1.14737178112,
20426.571092422],[3.2814918E-4,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1.658058E-5,4.90206728031,20426.571092422],[1.378043E-5,1.12846591367,11790.6290886588],[1.632096E-5,2.84548795207,7860.4193924392],[4.98395E-6,2.58682193892,9683.5945811164],[2.21985E-6,2.01346696541,19367.1891622328],[2.37454E-6,2.55136053886,15720.8387848784]],[[3.4551041E-4,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,
0],[.03341656453,4.66925680415,6283.0758499914],[3.4894275E-4,4.62610242189,12566.1516999828],[3.417572E-5,2.82886579754,3.523118349],[3.497056E-5,2.74411783405,5753.3848848968],[3.135899E-5,3.62767041756,77713.7714681205],[2.676218E-5,4.41808345438,7860.4193924392],[2.342691E-5,6.13516214446,3930.2096962196],[1.273165E-5,2.03709657878,529.6909650946],[1.324294E-5,.74246341673,11506.7697697936],[9.01854E-6,2.04505446477,26.2983197998],[1.199167E-5,1.10962946234,1577.3435424478],[8.57223E-6,3.50849152283,
398.1490034082],[7.79786E-6,1.17882681962,5223.6939198022],[9.9025E-6,5.23268072088,5884.9268465832],[7.53141E-6,2.53339052847,5507.5532386674],[5.05267E-6,4.58292599973,18849.2275499742],[4.92392E-6,4.20505711826,775.522611324],[3.56672E-6,2.91954114478,.0673103028],[2.84125E-6,1.89869240932,796.2980068164],[2.42879E-6,.34481445893,5486.777843175],[3.17087E-6,5.84901948512,11790.6290886588],[2.71112E-6,.31486255375,10977.078804699],[2.06217E-6,4.80646631478,2544.3144198834],[2.05478E-6,1.86953770281,
5573.1428014331],[2.02318E-6,2.45767790232,6069.7767545534],[1.26225E-6,1.08295459501,20.7753954924],[1.55516E-6,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4.303419E-5,2.63512233481,12566.1516999828]],[[8.721859E-5,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3.805678E-5,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[1.3956024E-4,3.05524609456,12566.1516999828],
[3.08372E-5,5.19846674381,77713.7714681205],[1.628463E-5,1.17387558054,5753.3848848968],[1.575572E-5,2.84685214877,7860.4193924392],[9.24799E-6,5.45292236722,11506.7697697936],[5.42439E-6,4.56409151453,3930.2096962196],[4.7211E-6,3.66100022149,5884.9268465832],[8.5831E-7,1.27079125277,161000.6857376741],[5.7056E-7,2.01374292245,83996.84731811189],[5.5736E-7,5.2415979917,71430.69561812909],[1.74844E-6,3.01193636733,18849.2275499742],[2.43181E-6,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,
6283.0758499914],[1.721238E-5,1.06442300386,12566.1516999828]],[[4.359385E-5,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[9.1798406E-4,5.75478744667,10021.8372800994],[2.7744987E-4,5.97049513147,3.523118349],[1.0610235E-4,2.93958560338,2281.2304965106],[1.2315897E-4,.84956094002,2810.9214616052],[8.926784E-5,4.15697846427,.0172536522],[8.715691E-5,6.11005153139,13362.4497067992],[6.797556E-5,
.36462229657,398.1490034082],[7.774872E-5,3.33968761376,5621.8429232104],[3.575078E-5,1.6618650571,2544.3144198834],[4.161108E-5,.22814971327,2942.4634232916],[3.075252E-5,.85696614132,191.4482661116],[2.628117E-5,.64806124465,3337.0893083508],[2.937546E-5,6.07893711402,.0673103028],[2.389414E-5,5.03896442664,796.2980068164],[2.579844E-5,.02996736156,3344.1355450488],[1.528141E-5,1.14979301996,6151.533888305],[1.798806E-5,.65634057445,529.6909650946],[1.264357E-5,3.62275122593,5092.1519581158],[1.286228E-5,
3.06796065034,2146.1654164752],[1.546404E-5,2.91579701718,1751.539531416],[1.024902E-5,3.69334099279,8962.4553499102],[8.91566E-6,.18293837498,16703.062133499],[8.58759E-6,2.4009381194,2914.0142358238],[8.32715E-6,2.46418619474,3340.5951730476],[8.3272E-6,4.49495782139,3340.629680352],[7.12902E-6,3.66335473479,1059.3819301892],[7.48723E-6,3.82248614017,155.4203994342],[7.23861E-6,.67497311481,3738.761430108],[6.35548E-6,2.92182225127,8432.7643848156],[6.55162E-6,.48864064125,3127.3133312618],[5.50474E-6,
3.81001042328,.9803210682],[5.5275E-6,4.47479317037,1748.016413067],[4.25966E-6,.55364317304,6283.0758499914],[4.15131E-6,.49662285038,213.299095438],[4.72167E-6,3.62547124025,1194.4470102246],[3.06551E-6,.38052848348,6684.7479717486],[3.12141E-6,.99853944405,6677.7017350506],[2.93198E-6,4.22131299634,20.7753954924],[3.02375E-6,4.48618007156,3532.0606928114],[2.74027E-6,.54222167059,3340.545116397],[2.81079E-6,5.88163521788,1349.8674096588],[2.31183E-6,1.28242156993,3870.3033917944],[2.83602E-6,5.7688543494,
3149.1641605882],[2.36117E-6,5.75503217933,3333.498879699],[2.74033E-6,.13372524985,3340.6797370026],[2.99395E-6,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[2.0622975E-4,4.26108844583,10021.8372800994],[3.452392E-5,4.7321039319,3.523118349],[2.586332E-5,4.60670058555,13362.4497067992],[8.41535E-6,4.45864030426,2281.2304965106]],[[5.8152577E-4,2.04961712429,3340.6124266998],[1.3459579E-4,2.45738706163,
6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[3.1365539E-4,4.4465105309,10021.8372800994],[3.4841E-5,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[2.0976948E-4,3.14159265359,0],[1.2834709E-4,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[4.6179117E-4,4.15595316782,10021.8372800994],[8.109733E-5,
5.55958416318,2810.9214616052],[7.485318E-5,1.77239078402,5621.8429232104],[5.523191E-5,1.3643630377,2281.2304965106],[3.82516E-5,4.49407183687,13362.4497067992],[2.306537E-5,.09081579001,2544.3144198834],[1.999396E-5,5.36059617709,3337.0893083508],[2.484394E-5,4.9254563992,2942.4634232916],[1.960195E-5,4.74249437639,3344.1355450488],[1.167119E-5,2.11260868341,5092.1519581158],[1.102816E-5,5.00908403998,398.1490034082],[8.99066E-6,4.40791133207,529.6909650946],[9.92252E-6,5.83861961952,6151.533888305],
[8.07354E-6,2.10217065501,1059.3819301892],[7.97915E-6,3.44839203899,796.2980068164],[7.40975E-6,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[1.28772E-4,0,0],[1.081588E-4,2.70888095665,10021.8372800994]],[[4.4242249E-4,.47930604954,3340.6124266998],[8.138042E-5,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,
5.41734730184,1059.3819301892],[9.7178296E-4,4.14264726552,632.7837393132],[7.2903078E-4,3.64042916389,522.5774180938],[6.4263975E-4,3.41145165351,103.0927742186],[3.9806064E-4,2.29376740788,419.4846438752],[3.8857767E-4,1.27231755835,316.3918696566],[2.7964629E-4,1.7845459182,536.8045120954],[1.358973E-4,5.7748104079,1589.0728952838],[8.246349E-5,3.5822792584,206.1855484372],[8.768704E-5,3.63000308199,949.1756089698],[7.368042E-5,5.0810119427,735.8765135318],[6.26315E-5,.02497628807,213.299095438],
[6.114062E-5,4.51319998626,1162.4747044078],[4.905396E-5,1.32084470588,110.2063212194],[5.305285E-5,1.30671216791,14.2270940016],[5.305441E-5,4.18625634012,1052.2683831884],[4.647248E-5,4.69958103684,3.9321532631],[3.045023E-5,4.31676431084,426.598190876],[2.609999E-5,1.56667394063,846.0828347512],[2.028191E-5,1.06376530715,3.1813937377],[1.764763E-5,2.14148655117,1066.49547719],[1.722972E-5,3.88036268267,1265.5674786264],[1.920945E-5,.97168196472,639.897286314],[1.633223E-5,3.58201833555,515.463871093],
[1.431999E-5,4.29685556046,625.6701923124],[9.73272E-6,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[3.0099479E-4,4.54540782858,1059.3819301892],[2.072092E-4,5.45943156902,522.5774180938],[1.2103653E-4,.16994816098,536.8045120954],[6.067987E-5,4.42422292017,103.0927742186],[5.433968E-5,3.98480737746,419.4846438752],[4.237744E-5,5.89008707199,14.2270940016]],[[4.7233601E-4,4.32148536482,7.1135470008],[3.0649436E-4,
2.929777887,529.6909650946],[1.4837605E-4,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8.101428E-5,3.60509572885,522.5774180938],[6.043996E-5,4.25883108339,1589.0728952838],[6.437782E-5,.30627119215,536.8045120954]],[[7.8203446E-4,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],
[.00187647346,2.07590383214,522.5774180938],[8.6792905E-4,.71001145545,419.4846438752],[7.2062974E-4,.21465724607,536.8045120954],[6.5517248E-4,5.9799588479,316.3918696566],[2.9134542E-4,1.67759379655,103.0927742186],[3.0135335E-4,2.16132003734,949.1756089698],[2.3453271E-4,3.54023522184,735.8765135318],[2.2283743E-4,4.19362594399,1589.0728952838],[2.3947298E-4,.2745803748,7.1135470008],[1.3032614E-4,2.96042965363,1162.4747044078],[9.70336E-5,1.90669633585,206.1855484372],[1.2749023E-4,2.71550286592,
1052.2683831884],[7.057931E-5,2.18184839926,1265.5674786264],[6.137703E-5,6.26418240033,846.0828347512],[2.616976E-5,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[6.1661816E-4,3.00076460387,1059.3819301892],[5.3443713E-4,3.89717383175,522.5774180938],[3.1185171E-4,4.88276958012,536.8045120954],[4.1390269E-4,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],
[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[7.92713E-4,3.84007056878,220.4126424388],[2.3990355E-4,4.66976924553,110.2063212194],[1.6573588E-4,.43719228296,419.4846438752],[1.4906995E-4,5.76903183869,316.3918696566],[1.582029E-4,.93809155235,632.7837393132],[1.4609559E-4,1.56518472,3.9321532631],[1.3160301E-4,4.44891291899,14.2270940016],[1.5053543E-4,2.71669915667,639.897286314],[1.3005299E-4,5.98119023644,11.0457002639],[1.0725067E-4,3.12939523827,202.2533951741],
[5.863206E-5,.23656938524,529.6909650946],[5.227757E-5,4.20783365759,3.1813937377],[6.126317E-5,1.76328667907,277.0349937414],[5.019687E-5,3.17787728405,433.7117378768],[4.59255E-5,.61977744975,199.0720014364],[4.005867E-5,2.24479718502,63.7358983034],[2.953796E-5,.98280366998,95.9792272178],[3.87367E-5,3.22283226966,138.5174968707],[2.461186E-5,2.03163875071,735.8765135318],[3.269484E-5,.77492638211,949.1756089698],[1.758145E-5,3.2658010994,522.5774180938],[1.640172E-5,5.5050445305,846.0828347512],
[1.391327E-5,4.02333150505,323.5054166574],[1.580648E-5,4.37265307169,309.2783226558],[1.123498E-5,2.83726798446,415.5524906121],[1.017275E-5,3.71700135395,227.5261894396],[8.48642E-6,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[9.3734369E-4,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[4.0244455E-4,2.04108104671,220.4126424388],[1.9941774E-4,1.2795439047,103.0927742186],[1.0511678E-4,
2.7488034213,14.2270940016],[6.416106E-5,.38238295041,639.897286314],[4.848994E-5,2.43037610229,419.4846438752],[4.056892E-5,2.92133209468,110.2063212194],[3.768635E-5,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[9.1841837E-4,.0732519584,213.299095438],[3.6661728E-4,0,0],[1.5274496E-4,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[8.4745939E-4,0,0],[3.0863357E-4,3.48441504555,220.4126424388],[3.4116062E-4,
.57297307557,206.1855484372],[1.473407E-4,2.11846596715,639.897286314],[9.916667E-5,5.79003188904,419.4846438752],[6.993564E-5,4.7360468972,7.1135470008],[4.807588E-5,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[3.6947916E-4,3.14159265359,0],[1.7966989E-4,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],
[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[6.9006962E-4,5.94099540992,419.4846438752],[6.1053367E-4,.94037691801,639.897286314],[4.8913294E-4,1.55733638681,202.2533951741],[3.4143772E-4,.19519102597,277.0349937414],[3.2401773E-4,5.47084567016,949.1756089698],[2.0936596E-4,.46349251129,735.8765135318],[9.796004E-5,5.20477537945,
1265.5674786264],[1.1993338E-4,5.98050967385,846.0828347512],[2.08393E-4,1.52102476129,433.7117378768],[1.5298404E-4,3.0594381494,529.6909650946],[6.465823E-5,.17732249942,1052.2683831884],[1.1380257E-4,1.7310542704,522.5774180938],[3.419618E-5,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,
7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[7.0328461E-4,5.39254450063,63.7358983034],[6.8892678E-4,6.09292483287,76.2660712756],[6.1998615E-4,2.26952066061,2.9689454166],[6.1950719E-4,2.85098872691,11.0457002639],[2.646877E-4,3.14152083966,71.8126531507],[2.5710476E-4,6.11379840493,
454.9093665273],[2.107885E-4,4.36059339067,148.0787244263],[1.7818647E-4,1.74436930289,36.6485629295],[1.4613507E-4,4.73732166022,3.9321532631],[1.1162509E-4,5.8268179635,224.3447957019],[1.099791E-4,.48865004018,138.5174968707],[9.527478E-5,2.95516862826,35.1640902212],[7.545601E-5,5.236265824,109.9456887885],[4.220241E-5,3.23328220918,70.8494453042],[4.0519E-5,2.277550173,151.0476698429],[3.354596E-5,1.0654900738,4.4534181249],[2.926718E-5,4.62903718891,9.5612275556],[3.49034E-5,5.48306144511,146.594251718],
[3.144069E-5,4.75199570434,77.7505439839],[2.922333E-5,5.35235361027,85.8272988312],[2.272788E-5,4.36600400036,70.3281804424],[2.051219E-5,1.51773566586,.1118745846],[2.148602E-5,.60745949945,38.1330356378],[1.991643E-5,4.92437588682,277.0349937414],[1.376226E-5,2.04283539351,65.2203710117],[1.666902E-5,3.62744066769,380.12776796],[1.284107E-5,3.11347961505,202.2533951741],[1.150429E-5,.93343589092,3.1813937377],[1.533221E-5,2.58594681212,52.6901980395],[1.281604E-5,.54271272721,222.8603229936],[1.372139E-5,
4.19641530878,111.4301614968],[1.221029E-5,.1990065003,108.4612160802],[9.46181E-6,1.19253165736,127.4717966068],[1.150989E-5,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[2.4456474E-4,1.71260334156,1.4844727083],[9.258442E-5,.4282973235,11.0457002639],[8.265977E-5,1.50218091379,63.7358983034],[9.15016E-5,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[6.23414E-4,5.08111189648,149.5631971346],[6.1601196E-4,3.14159265359,
0],[9.963722E-5,1.61603805646,76.2660712756],[9.92616E-5,.57630380333,73.297125859]],[[3.4101978E-4,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,
1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[9.3192405E-4,.17437220467,36.6485629295],[7.1424548E-4,4.24509236074,224.3447957019],[8.9806014E-4,3.66105364565,109.9456887885],[3.9009723E-4,1.66971401684,70.8494453042],[4.6677296E-4,1.39976401694,35.1640902212],[3.9025624E-4,3.36234773834,277.0349937414],[3.6755274E-4,3.88649278513,146.594251718],[3.0348723E-4,.70100838798,151.0476698429],[2.9156413E-4,3.180563367,77.7505439839],
[2.2637073E-4,.72518687029,529.6909650946],[1.1959076E-4,1.7504339214,984.6003316219],[2.5620756E-4,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[4.2064466E-4,5.41054993053,2.9689454166],[3.7714584E-4,6.09221808686,35.1640902212],[3.3784738E-4,1.24488874087,76.2660712756],[1.6482741E-4,7.727998E-5,491.5579294568],
[9.198584E-5,4.93747051954,39.6175083461],[8.99425E-5,.27462171806,175.1660598002]],[[38.13303563957,0,0],[1.6604172E-4,4.86323329249,1.4844727083],[1.5744045E-4,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[2.7780087E-4,5.91271884599,76.2660712756],[2.7623609E-4,0,0],[1.5355489E-4,2.52123799551,36.6485629295],[1.5448133E-4,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,
5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[1.201232E-4,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7.571796E-5,1.07149207335,388.4651552382]]]]};e.DeltaT_EspenakMeeus=sa;e.DeltaT_JplHorizons=function(a){return sa(Math.min(a,17*365.24217))};var Wb=sa;e.SetDeltaTFunction=function(a){Wb=
a};var O=function(a){if(a instanceof O)this.date=a.date,this.ut=a.ut,this.tt=a.tt;else if(a instanceof Date&&Number.isFinite(a.getTime()))this.date=a,this.ut=(a.getTime()-dd.getTime())/864E5,this.tt=Vb(this.ut);else if(Number.isFinite(a))this.date=new Date(dd.getTime()+864E5*a),this.ut=a,this.tt=Vb(this.ut);else throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";};O.FromTerrestrialTime=function(a){for(var b=new O(a);;){var c=a-b.tt;if(1E-12>Math.abs(c))return b;
b=b.AddDays(c)}};O.prototype.toString=function(){return this.date.toISOString()};O.prototype.AddDays=function(a){return new O(this.ut+a)};e.AstroTime=O;e.MakeTime=v;var $a;e.e_tilt=da;e.CalcMoonCount=0;var ed=function(a,b,c,d,f,g){this.elat=a;this.elon=b;this.mlat=c;this.mlon=d;this.dist_km=f;this.diam_deg=g};e.LibrationInfo=ed;e.Libration=function(a){var b=v(a);a=b.tt/36525;var c=a*a,d=c*a,f=c*c,g=ea(b);b=g.geo_eclip_lon;var h=g.geo_eclip_lat;g=g.distance_au*e.KM_PER_AU;var l=1.543*e.DEG2RAD,k=e.DEG2RAD*
Ga(93.272095+483202.0175233*a-.0036539*c-d/3526E3+f/86331E4),n=e.DEG2RAD*Ga(125.0445479-1934.1362891*a+.0020754*c+d/467441-f/60616E3),p=e.DEG2RAD*Ga(357.5291092+35999.0502909*a-1.536E-4*c+d/2449E4),q=e.DEG2RAD*Ga(134.9633964+477198.8675055*a+.0087414*c+d/69699-f/14712E3);d=e.DEG2RAD*Ga(297.8501921+445267.1114034*a-.0018819*c+d/545868-f/113065E3);c=1-.002516*a-7.4E-6*c;var t=b-n;f=Math.atan2(Math.sin(t)*Math.cos(h)*Math.cos(l)-Math.sin(h)*Math.sin(l),Math.cos(t)*Math.cos(h));var y=Fa(e.RAD2DEG*(f-
k));l=Math.asin(-Math.sin(t)*Math.cos(h)*Math.sin(l)-Math.sin(h)*Math.cos(l));t=-.02752*Math.cos(q)+-.02245*Math.sin(k)+.00684*Math.cos(q-2*k)+-.00293*Math.cos(2*k)+-8.5E-4*Math.cos(2*k-2*d)+-5.4E-4*Math.cos(q-2*d)+-2E-4*Math.sin(q+k)+-2E-4*Math.cos(q+2*k)+-2E-4*Math.cos(q-k)+1.4E-4*Math.cos(q+2*k-2*d);var x=-.02816*Math.sin(q)+.02244*Math.cos(k)+-.00682*Math.sin(q-2*k)+-.00279*Math.sin(2*k)+-8.3E-4*Math.sin(2*k-2*d)+6.9E-4*Math.sin(q-2*d)+4E-4*Math.cos(q+k)+-2.5E-4*Math.sin(2*q)+-2.3E-4*Math.sin(q+
2*k)+2E-4*Math.cos(q-k)+1.9E-4*Math.sin(q-k)+1.3E-4*Math.sin(q+2*k-2*d)+-1E-4*Math.cos(q-3*k);return new ed(e.RAD2DEG*l+(x*Math.cos(f)-t*Math.sin(f)),y+(-(.0252*c*Math.sin(p)+.00473*Math.sin(2*q-2*k)+-.00467*Math.sin(q)+.00396*Math.sin(e.DEG2RAD*(119.75+131.849*a))+.00276*Math.sin(2*q-2*d)+.00196*Math.sin(n)+-.00183*Math.cos(q-k)+.00115*Math.sin(q-2*d)+-9.6E-4*Math.sin(q-d)+4.6E-4*Math.sin(2*k-2*d)+-3.9E-4*Math.sin(q-k)+-3.2E-4*Math.sin(q-p-d)+2.7E-4*Math.sin(2*q-p-2*d)+2.3E-4*Math.sin(e.DEG2RAD*
(72.56+20.186*a))+-1.4E-4*Math.sin(2*d)+1.4E-4*Math.cos(2*q-2*k)+-1.2E-4*Math.sin(q-2*k)+-1.2E-4*Math.sin(2*q)+1.1E-4*Math.sin(2*q-2*p-2*d))+(t*Math.cos(f)+x*Math.sin(f))*Math.tan(l)),e.RAD2DEG*h,e.RAD2DEG*b,g,2*e.RAD2DEG*Math.atan(1737.4/Math.sqrt(g*g-1737.4*1737.4)))};var eb;e.SiderealTime=bc;var E=function(a,b,c,d){this.x=a;this.y=b;this.z=c;this.t=d};E.prototype.Length=function(){return Math.hypot(this.x,this.y,this.z)};e.Vector=E;var I=function(a,b,c,d,f,g,h){this.x=a;this.y=b;this.z=c;this.vx=
d;this.vy=f;this.vz=g;this.t=h};e.StateVector=I;var Ba=function(a,b,c){this.lat=w(a);this.lon=w(b);this.dist=w(c)};e.Spherical=Ba;var gb=function(a,b,c,d){this.ra=w(a);this.dec=w(b);this.dist=w(c);this.vec=d};e.EquatorialCoordinates=gb;var J=function(a){this.rot=a};e.RotationMatrix=J;e.MakeRotation=function(a){if(!qd(a))throw"Argument must be a [3][3] array of numbers";return new J(a)};var ec=function(a,b,c,d){this.azimuth=w(a);this.altitude=w(b);this.ra=w(c);this.dec=w(d)};e.HorizontalCoordinates=
ec;var gc=function(a,b,c){this.vec=a;this.elat=w(b);this.elon=w(c)};e.EclipticCoordinates=gc;e.Horizon=hb;var zb=function(a,b,c){this.latitude=a;this.longitude=b;this.height=c;za(this)};e.Observer=zb;e.SunPosition=fc;e.Equator=Pa;e.ObserverVector=function(a,b,c){a=v(a);var d=ca(a);b=xb(b,d).pos;c||(b=fb(b,a,F.Into2000));return yb(b,a)};e.ObserverState=function(a,b,c){a=v(a);var d=ca(a);b=xb(b,d);b=new I(b.pos[0],b.pos[1],b.pos[2],b.vel[0],b.vel[1],b.vel[2],a);return c?b:(c=F.Into2000,c===F.Into2000?
(d=Na(a,c),b=Ea(d,b),a=Ma(a,c),a=Ea(a,b)):(d=Ma(a,c),b=Ea(d,b),a=Na(a,c),a=Ea(a,b)),a)};e.VectorObserver=function(a,b){var c=ca(a.t),d=[a.x,a.y,a.z];b||(d=wa(d,a.t,F.From2000),d=xa(d,a.t,F.From2000));b=d[0]*e.KM_PER_AU;var f=d[1]*e.KM_PER_AU;d=d[2]*e.KM_PER_AU;a=Math.hypot(b,f);if(1E-6>a){c=0;var g=0<d?90:-90;d=Math.abs(d)-6356.751857971648}else{for(c=e.RAD2DEG*Math.atan2(f,b)-15*c;-180>=c;)c+=360;for(;180<c;)c-=360;g=Math.atan2(d,a);for(var h,l=0;;){if(10<++l)throw"inverse_terra failed to converge.";
b=Math.cos(g);f=Math.sin(g);var k=b*b,n=f*f,p=k+.9933056020041345*n;h=Math.sqrt(p);var q=-42.69778487239616*f*b/h-d*b+a*f;if(1E-8>Math.abs(q))break;g-=q/(-42.69778487239616*((k-n)/h-n*k*-.006694397995865464/(-42.69778487239616*p))+d*f+a*b)}g*=e.RAD2DEG;h=6378.1366/h;d=Math.abs(f)>Math.abs(b)?d/f-.9933056020041345*h:a/b-h}return new zb(g,c,1E3*d)};e.ObserverGravity=function(a,b){a=Math.sin(a*e.DEG2RAD);a*=a;return 9.7803253359*(1+.00193185265241*a)/Math.sqrt(1-.00669437999013*a)*(1-(3.15704E-7-2.10269E-9*
a)*b+7.37452E-14*b*b)};e.Ecliptic=Qa;e.GeoMoon=Y;e.EclipticGeoMoon=ib;e.GeoMoonState=Ra;e.GeoEmbState=Bb;var na=[[-73E4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[7.3458569351457E-4,.0022785014891658,4.8619778602049E-4]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,2.2295915939915E-4,7.0143443551414E-4]],[-642400,[-29.441003929957,-6.43016153057,
6.858481011305],[8.4495803960544E-4,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,3.5168075922288E-4]],[-584E3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,5.3457141292226E-4,7.5929169129793E-4]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[6.1010603013347E-5,-.0031326500935382,-9.9346125151067E-4]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,
.0021347678412429,1.9074436384343E-4]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,8.328308359951E-4,8.0260156912107E-4]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-6.3257063052907E-4,-.0029969577578221,-7.4476074151596E-4]],[-438E3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-2.0937793168297E-6]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,8.3333973416824E-4]],
[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-4.9015526126399E-4]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-2.3369181613312E-4]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,8.4823598806262E-4]],[-292E3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-2.4377362639479E-4]],[-262800,[17.050384798092,
-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-4.9548725258825E-4]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,8.4177586176055E-4]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-1.9657304369835E-5]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,5.139363329243E-4,-7.7293066202546E-4]],[-146E3,[40.94685725864,25.904973592021,-4.256336240499],
[-8.3652705194051E-4,.0018129497136404,8.156422827306E-4]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,1.7401209844705E-4]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-2.5279858672148E-4,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-5.0525450073192E-4,.0019910074335507,7.7440196540269E-4]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,
3.3652250216211E-4]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-1.4717608981871E-4,.0021404187242141,7.1486567806614E-4]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-6.3233636090933E-4,4.7664798895648E-4]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,
7.700705617215,-10.814273666425],[2.3174803055677E-4,.0022402163127924,6.2988756452032E-4]],[146E3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-2.1751799585364E-4,5.9556516201114E-4]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[6.5059779150669E-4,.0022725657282262,5.1133743202822E-4]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,
1.7533423831993E-4,6.9128485798076E-4]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[9.3581363109681E-4,-.0030610357109184,-.0012364201089345]],[292E3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,3.6230548231153E-4]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,5.3102050468554E-4,7.5938408813008E-4]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[4.5605107450676E-5,-.0031308219926928,-9.9066533301924E-4]],
[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,1.8002516202204E-4]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,8.6046232702817E-4,8.0614690298954E-4]],[438E3,[-29.57674022923,11.863535943587,12.631323039872],[-7.2292830060955E-4,-.0029587820140709,-7.08242964503E-4]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-3.8528655083926E-5]],[496400,[31.375957451819,38.050372720763,
2.433138343754],[-.0015546055556611,.0011699815465629,8.3565439266001E-4]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-4.2542017598193E-4]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-3.0243665086079E-4]],[584E3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,8.4762160640137E-4]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,
-.0021939631314577,-1.631691327518E-4]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,9.1860931752944E-4,-5.9939422488627E-4]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,8.3578230511981E-4]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,7.0414782780416E-5]],[73E4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,1.609846120227E-4,-9.0672150593868E-4]]],
B=function(a,b,c){this.x=a;this.y=b;this.z=c};B.prototype.clone=function(){return new B(this.x,this.y,this.z)};B.prototype.ToAstroVector=function(a){return new E(this.x,this.y,this.z,a)};B.zero=function(){return new B(0,0,0)};B.prototype.quadrature=function(){return this.x*this.x+this.y*this.y+this.z*this.z};B.prototype.add=function(a){return new B(this.x+a.x,this.y+a.y,this.z+a.z)};B.prototype.sub=function(a){return new B(this.x-a.x,this.y-a.y,this.z-a.z)};B.prototype.incr=function(a){this.x+=a.x;
this.y+=a.y;this.z+=a.z};B.prototype.decr=function(a){this.x-=a.x;this.y-=a.y;this.z-=a.z};B.prototype.mul=function(a){return new B(a*this.x,a*this.y,a*this.z)};B.prototype.div=function(a){return new B(this.x/a,this.y/a,this.z/a)};B.prototype.mean=function(a){return new B((this.x+a.x)/2,(this.y+a.y)/2,(this.z+a.z)/2)};B.prototype.neg=function(){return new B(-this.x,-this.y,-this.z)};var X=function(a,b,c){this.tt=a;this.r=b;this.v=c};X.prototype.clone=function(){return new X(this.tt,this.r,this.v)};
X.prototype.sub=function(a){return new X(this.tt,this.r.sub(a.r),this.v.sub(a.v))};var Da=function(a){var b=new X(a,new B(0,0,0),new B(0,0,0));this.Jupiter=R(b,a,m.Jupiter,2.825345909524226E-7);this.Saturn=R(b,a,m.Saturn,8.459715185680659E-8);this.Uranus=R(b,a,m.Uranus,1.292024916781969E-8);this.Neptune=R(b,a,m.Neptune,1.524358900784276E-8);this.Jupiter.r.decr(b.r);this.Jupiter.v.decr(b.v);this.Saturn.r.decr(b.r);this.Saturn.v.decr(b.v);this.Uranus.r.decr(b.r);this.Uranus.v.decr(b.v);this.Neptune.r.decr(b.r);
this.Neptune.v.decr(b.v);this.Sun=new X(a,b.r.mul(-1),b.v.mul(-1))};Da.prototype.Acceleration=function(a){var b=Ta(a,2.959122082855911E-4,this.Sun.r);b.incr(Ta(a,2.825345909524226E-7,this.Jupiter.r));b.incr(Ta(a,8.459715185680659E-8,this.Saturn.r));b.incr(Ta(a,1.292024916781969E-8,this.Uranus.r));b.incr(Ta(a,1.524358900784276E-8,this.Neptune.r));return b};var Ua=function(a,b,c,d){this.tt=a;this.r=b;this.v=c;this.a=d};Ua.prototype.clone=function(){return new Ua(this.tt,this.r.clone(),this.v.clone(),
this.a.clone())};var ic=function(a,b){this.bary=a;this.grav=b},Ib=[],rd=new J([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),tb=[{mu:2.82489428433814E-7,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-1.925258348666E-4,4.9369589722645,.01358483658305],[-9.70803596076E-5,4.3188796477322,.01303413843243],[-8.988174165E-5,1.9080016428617,.00305064867158],[-5.53101050262E-5,
1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[6.260521444113E-4,1.446188898627,3.5515522949802],[3.52747346169E-5,2.1256287034578,1.2727416567E-4]],zeta:[[3.142172466014E-4,2.7964219722923,-.002315096098],[9.04169207946E-5,1.0477061879627,-5.6920638196E-4]]},{mu:2.82483274392893E-7,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4.324367498E-7,1.819645606291,1.7822295777568]],l:[[8.576433172936E-4,4.3188693178264,.01303413830805],[4.549582875086E-4,
1.4936531751079,.01293892881962],[3.248939825174E-4,1.8196494533458,1.7822295777568],[-3.074250079334E-4,4.9377037005911,.01358483286724],[1.982386144784E-4,1.907986905476,.00305101212869],[1.834063551804E-4,2.1402853388529,.00145009789338],[-1.434383188452E-4,5.622214036663,.89111478887838],[-7.71939140944E-5,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[2.988994545555E-4,5.9097265185595,1.7693227079462],[2.13903639035E-4,2.1256289300016,1.2727418407E-4],
[1.980963564781E-4,2.743516829265,6.7797343009E-4],[1.210388158965E-4,5.5839943711203,3.20566149E-5],[8.37042048393E-5,1.6094538368039,-.90402165808846],[8.23525166369E-5,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-5.692064054E-4],[2.200421034564E-4,3.3368857864364,-1.2491307307E-4],[1.662544744719E-4,2.4134862374711,0],[5.90282470983E-5,5.9719930968366,-3.056160225E-5]]},{mu:2.82498184184723E-7,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1.393029911E-6,
1.1586745884981,2.6733443704266]],l:[[2.310797886226E-4,2.1402987195942,.00145009784384],[-1.828635964118E-4,4.3188672736968,.01303413828263],[1.512378778204E-4,4.9373102372298,.01358483481252],[-1.163720969778E-4,4.300265986149,2.6733443704266],[-9.55478069846E-5,1.4936612842567,.01293892879857],[8.15246854464E-5,5.6222137132535,.89111478887838],[-8.01219679602E-5,1.2995922951532,1.0034433456729],[-6.07017260182E-5,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,1.2727413029E-4],
[7.71093122676E-4,5.5836330003496,3.20643411E-5],[5.925911780766E-4,4.0899396636448,-.01290686414666],[2.045597496146E-4,5.2713683670372,-.12523544076106],[1.785118648258E-4,.28743156721063,.8782079244252],[1.131999784893E-4,1.4462127277818,3.5515522949802],[-6.5877816921E-5,2.2702423990985,-1.7951364394537],[4.97058888328E-5,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-1.2491307058E-4],[8.533093128905E-4,2.4133881688166,0],[3.513347911037E-4,5.9720789850127,-3.056101771E-5],
[-1.441929255483E-4,1.0477061764435,-5.6920632124E-4]]},{mu:2.82492144889909E-7,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3.595204947E-6,.64965776007116,.50172168165034],[2.7580210652E-6,1.808423578151,3.1750660413359]],l:[[5.586040123824E-4,2.1404207189815,.00145009793231],[-3.805813868176E-4,2.7358844897853,2.972965062E-5],[2.205152863262E-4,.649796525964,.5017216724358],[1.877895151158E-4,1.8084787604005,3.1750660413359],[7.66916975242E-5,6.2720114319755,1.3928364636651],
[7.47056855106E-5,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3.206509914E-5],[2.065924169942E-4,5.9209831565786,.37648624194703],[1.589869764021E-4,.28744006242623,.8782079244252],[-1.561131605348E-4,2.1257397865089,1.2727441285E-4],[1.486043380971E-4,1.4462134301023,3.5515522949802],[6.35073108731E-5,5.9096803285954,1.7693227129285],[5.99351698525E-5,4.1125517584798,-2.7985797954589],[5.40660842731E-5,5.5390350845569,.00286834082283],[-4.89596900866E-5,4.6218149483338,
-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3.056125525E-5],[-2.604479450559E-4,3.3368746306409,-1.2491309972E-4],[3.3211214323E-5,5.5604137742337,.00290037688507]]}],fd=function(a,b,c,d){this.io=a;this.europa=b;this.ganymede=c;this.callisto=d};e.JupiterMoonsInfo=fd;e.JupiterMoons=function(a){a=new O(a);return new fd(kb(a,tb[0]),kb(a,tb[1]),kb(a,tb[2]),kb(a,tb[3]))};e.HelioVector=Z;e.HelioDistance=oa;e.CorrectLightTravel=lc;var nc=function(a,
b,c,d){this.observerBody=a;this.targetBody=b;this.aberration=c;this.observerPos=d};nc.prototype.Position=function(a){this.aberration&&(this.observerPos=Z(this.observerBody,a));var b=Z(this.targetBody,a);return new E(b.x-this.observerPos.x,b.y-this.observerPos.y,b.z-this.observerPos.z,a)};e.BackdatePosition=mc;e.GeoVector=W;e.BaryState=function(a,b){b=v(b);if(a===m.SSB)return new I(0,0,0,0,0,0,b);if(a===m.Pluto)return Hb(b,!1);var c=new Da(b.tt);switch(a){case m.Sun:return pa(c.Sun,b);case m.Jupiter:return pa(c.Jupiter,
b);case m.Saturn:return pa(c.Saturn,b);case m.Uranus:return pa(c.Uranus,b);case m.Neptune:return pa(c.Neptune,b);case m.Moon:case m.EMB:var d=Sa(M[m.Earth],b.tt);a=a===m.Moon?Ra(b):Bb(b);return new I(a.x+c.Sun.r.x+d.r.x,a.y+c.Sun.r.y+d.r.y,a.z+c.Sun.r.z+d.r.z,a.vx+c.Sun.v.x+d.v.x,a.vy+c.Sun.v.y+d.v.y,a.vz+c.Sun.v.z+d.v.z,b)}if(a in M)return a=Sa(M[a],b.tt),new I(c.Sun.r.x+a.r.x,c.Sun.r.y+a.r.y,c.Sun.r.z+a.r.z,c.Sun.v.x+a.v.x,c.Sun.v.y+a.v.y,c.Sun.v.z+a.v.z,b);throw'BaryState: Unsupported body "'+
a+'"';};e.HelioState=mb;e.Search=K;e.SearchSunLongitude=oc;e.PairLongitude=Jb;e.AngleFromSun=Ha;e.EclipticLongitude=qa;var pc=function(a,b,c,d,f,g,h,l){this.time=a;this.mag=b;this.phase_angle=c;this.helio_dist=d;this.geo_dist=f;this.gc=g;this.hc=h;this.ring_tilt=l;this.phase_fraction=(1+Math.cos(e.DEG2RAD*c))/2};e.IlluminationInfo=pc;e.Illumination=nb;e.SearchRelativeLongitude=Ia;e.MoonPhase=Kb;e.SearchMoonPhase=Wa;var rc=function(a,b){this.quarter=a;this.time=b};e.MoonQuarter=rc;e.SearchMoonQuarter=
qc;e.NextMoonQuarter=function(a){a=new Date(a.time.date.getTime()+5184E5);return qc(a)};var tc=function(a,b,c){this.pressure=a;this.temperature=b;this.density=c};e.AtmosphereInfo=tc;e.Atmosphere=sc;e.SearchRiseSet=function(a,b,c,d,f,g){g=void 0===g?0:g;if(!Number.isFinite(g)||0>g)throw"Invalid value for metersAboveGround: "+g;a:switch(a){case m.Sun:var h=Nc;break a;case m.Moon:h=Dd;break a;default:h=0}var l=sc(b.height-g),k=b.latitude*e.DEG2RAD,n=Math.sin(k);k=Math.cos(k);var p=1/Math.hypot(k,.996647180302104*
n),q=(b.height-g)/1E3,t=.175*Math.pow(1-.0065/283.15*(b.height-2/3*g),3.256);return uc(a,b,c,d,f,h,e.RAD2DEG*-(Math.sqrt(2*(1-t)*g/(1E3*Math.hypot((6378.1366*p+q)*k,(6335.438815127603*p+q)*n)))/(1-t))-Ed*l.density)};e.SearchAltitude=function(a,b,c,d,f,g){if(!Number.isFinite(g)||-90>g||90<g)throw"Invalid altitude angle: "+g;return uc(a,b,c,d,f,0,g)};var ud=function(a,b,c,d){this.tx=a;this.ty=b;this.ax=c;this.ay=d},gd=function(a,b){this.time=a;this.hor=b};e.HourAngleEvent=gd;e.SearchHourAngle=function(a,
b,c,d,f){f=void 0===f?1:f;za(b);d=v(d);var g=0;if(a===m.Earth)throw"Cannot search for hour angle of the Earth.";w(c);if(0>c||24<=c)throw"Invalid hour angle "+c;w(f);if(0===f)throw"Direction must be positive or negative.";for(;;){++g;var h=ca(d),l=Pa(a,d,b,!0,!0);h=(c+l.ra-b.longitude/15-h)%24;1===g?0<f?0>h&&(h+=24):0<h&&(h-=24):-12>h?h+=24:12<h&&(h-=24);if(.1>3600*Math.abs(h))return a=hb(d,b,l.ra,l.dec,"normal"),new gd(d,a);d=d.AddDays(h/24*.9972695717592592)}};e.HourAngle=function(a,b,c){var d=v(b);
b=bc(d);a=Pa(a,d,c,!0,!0);c=(c.longitude/15+b-a.ra)%24;0>c&&(c+=24);return c};var hd=function(a,b,c,d){this.mar_equinox=a;this.jun_solstice=b;this.sep_equinox=c;this.dec_solstice=d};e.SeasonInfo=hd;e.Seasons=function(a){function b(h,l,k){l=new Date(Date.UTC(a,l-1,k));h=oc(h,l,20);if(!h)throw"Cannot find season change near "+l.toISOString();return h}a instanceof Date&&Number.isFinite(a.getTime())&&(a=a.getUTCFullYear());if(!Number.isSafeInteger(a))throw"Cannot calculate seasons because year argument "+
a+" is neither a Date nor a safe integer.";var c=b(0,3,10),d=b(90,6,10),f=b(180,9,10),g=b(270,12,10);return new hd(c,d,f,g)};var wc=function(a,b,c,d){this.time=a;this.visibility=b;this.elongation=c;this.ecliptic_separation=d};e.ElongationEvent=wc;e.Elongation=vc;e.SearchMaxElongation=function(a,b){function c(n){var p=n.AddDays(-.005);n=n.AddDays(.005);p=Ha(a,p);n=Ha(a,n);return(p-n)/.01}b=v(b);var d={Mercury:{s1:50,s2:85},Venus:{s1:40,s2:50}}[a];if(!d)throw"SearchMaxElongation works for Mercury and Venus only.";
for(var f=0;2>=++f;){var g=qa(a,b),h=qa(m.Earth,b),l=Fa(g-h),k=g=h=void 0;l>=-d.s1&&l<+d.s1?(k=0,h=+d.s1,g=+d.s2):l>=+d.s2||l<-d.s2?(k=0,h=-d.s2,g=-d.s1):0<=l?(k=-Va(a)/4,h=+d.s1,g=+d.s2):(k=-Va(a)/4,h=-d.s2,g=-d.s1);l=b.AddDays(k);h=Ia(a,h,l);g=Ia(a,g,h);l=c(h);if(0<=l)throw"SearchMaxElongation: internal error: m1 = "+l;k=c(g);if(0>=k)throw"SearchMaxElongation: internal error: m2 = "+k;l=K(c,h,g,{init_f1:l,init_f2:k,dt_tolerance_seconds:10});if(!l)throw"SearchMaxElongation: failed search iter "+
f+" (t1="+h.toString()+", t2="+g.toString()+")";if(l.tt>=b.tt)return vc(a,l);b=g.AddDays(1)}throw"SearchMaxElongation: failed to find event after 2 tries.";};e.SearchPeakMagnitude=function(a,b){function c(k){var n=k.AddDays(-.005);k=k.AddDays(.005);n=nb(a,n).mag;return(nb(a,k).mag-n)/.01}if(a!==m.Venus)throw"SearchPeakMagnitude currently works for Venus only.";b=v(b);for(var d=0;2>=++d;){var f=qa(a,b),g=qa(m.Earth,b),h=Fa(f-g),l=f=g=void 0;-10<=h&&10>h?(l=0,g=10,f=30):30<=h||-30>h?(l=0,g=-30,f=-10):
0<=h?(l=-Va(a)/4,g=10,f=30):(l=-Va(a)/4,g=-30,f=-10);h=b.AddDays(l);g=Ia(a,g,h);f=Ia(a,f,g);h=c(g);if(0<=h)throw"SearchPeakMagnitude: internal error: m1 = "+h;l=c(f);if(0>=l)throw"SearchPeakMagnitude: internal error: m2 = "+l;h=K(c,g,f,{init_f1:h,init_f2:l,dt_tolerance_seconds:10});if(!h)throw"SearchPeakMagnitude: failed search iter "+d+" (t1="+g.toString()+", t2="+f.toString()+")";if(h.tt>=b.tt)return nb(a,h);b=f.AddDays(1)}throw"SearchPeakMagnitude: failed to find event after 2 tries.";};var Ja;
(function(a){a[a.Pericenter=0]="Pericenter";a[a.Apocenter=1]="Apocenter"})(Ja=e.ApsisKind||(e.ApsisKind={}));var Xa=function(a,b,c){this.time=a;this.kind=b;this.dist_au=c;this.dist_km=c*e.KM_PER_AU};e.Apsis=Xa;e.SearchLunarApsis=xc;e.NextLunarApsis=function(a){var b=xc(a.time.AddDays(11));if(1!==b.kind+a.kind)throw"NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev="+a.kind+" @ "+a.time.toString()+", next="+b.kind+" @ "+b.time.toString();return b};e.SearchPlanetApsis=zc;
e.NextPlanetApsis=function(a,b){if(b.kind!==Ja.Pericenter&&b.kind!==Ja.Apocenter)throw"Invalid apsis kind: "+b.kind;var c=b.time.AddDays(.25*aa[a].OrbitalPeriod);a=zc(a,c);if(1!==a.kind+b.kind)throw"Internal error: previous apsis was "+b.kind+", but found "+a.kind+" for next apsis.";return a};e.InverseRotation=Ka;e.CombineRotation=ja;e.IdentityMatrix=function(){return new J([[1,0,0],[0,1,0],[0,0,1]])};e.Pivot=function(a,b,c){if(0!==b&&1!==b&&2!==b)throw"Invalid axis "+b+". Must be [0, 1, 2].";var d=
w(c)*e.DEG2RAD;c=Math.cos(d);d=Math.sin(d);var f=(b+1)%3,g=(b+2)%3,h=[[0,0,0],[0,0,0],[0,0,0]];h[f][f]=c*a.rot[f][f]-d*a.rot[f][g];h[f][g]=d*a.rot[f][f]+c*a.rot[f][g];h[f][b]=a.rot[f][b];h[g][f]=c*a.rot[g][f]-d*a.rot[g][g];h[g][g]=d*a.rot[g][f]+c*a.rot[g][g];h[g][b]=a.rot[g][b];h[b][f]=c*a.rot[b][f]-d*a.rot[b][g];h[b][g]=d*a.rot[b][f]+c*a.rot[b][g];h[b][b]=a.rot[b][b];return new J(h)};e.VectorFromSphere=lb;e.EquatorFromVector=Mb;e.SphereFromVector=Nb;e.HorizonFromVector=function(a,b){a=Nb(a);a.lon=
Ac(a.lon);a.lat+=Oa(b,a.lat);return a};e.VectorFromHorizon=function(a,b,c){b=v(b);var d=Ac(a.lon);c=a.lat+Bc(c,a.lat);a=new Ba(c,d,a.dist);return lb(a,b)};e.Refraction=Oa;e.InverseRefraction=Bc;e.RotateVector=Ya;e.RotateState=Ea;e.Rotation_EQJ_ECL=Cc;e.Rotation_ECL_EQJ=function(){return new J([[1,0,0],[0,.9174821430670688,.3977769691083922],[0,-.3977769691083922,.9174821430670688]])};e.Rotation_EQJ_EQD=ob;e.Rotation_EQJ_ECT=function(a){var b=v(a);a=ob(b);b=Jc(b);return ja(a,b)};e.Rotation_ECT_EQJ=
function(a){var b=v(a);a=Ic(b);b=pb(b);return ja(a,b)};e.Rotation_EQD_EQJ=pb;e.Rotation_EQD_HOR=Ob;e.Rotation_HOR_EQD=Dc;e.Rotation_HOR_EQJ=Ec;e.Rotation_EQJ_HOR=function(a,b){a=Ec(a,b);return Ka(a)};e.Rotation_EQD_ECL=Fc;e.Rotation_ECL_EQD=Gc;e.Rotation_ECL_HOR=Hc;e.Rotation_HOR_ECL=function(a,b){a=Hc(a,b);return Ka(a)};e.Rotation_EQJ_GAL=function(){return new J([[-.0548624779711344,.4941095946388765,-.8676668813529025],[-.8734572784246782,-.4447938112296831,-.1980677870294097],[-.483800052994852,
.7470034631630423,.4559861124470794]])};e.Rotation_GAL_EQJ=function(){return new J([[-.0548624779711344,-.8734572784246782,-.483800052994852],[.4941095946388765,-.4447938112296831,.7470034631630423],[-.8676668813529025,-.1980677870294097,.4559861124470794]])};e.Rotation_ECT_EQD=Ic;e.Rotation_EQD_ECT=Jc;var Fd=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],
["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],
["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],
["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],Gd=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,
0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],
[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,
1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,
1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],
[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,
468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,
2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],
[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,
6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,
3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],
[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,
0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],
[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],
[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],Tb,id,jd=function(a,b,c,d){this.symbol=a;this.name=b;this.ra1875=c;this.dec1875=d};e.ConstellationInfo=jd;e.Constellation=function(a,b){w(a);w(b);if(-90>b||90<b)throw"Invalid declination angle. Must be -90..+90.";
a%=24;0>a&&(a+=24);Tb||(Tb=ob(new O(-45655.74141261017)),id=new O(0));a=new Ba(b,15*a,1);a=lb(a,id);a=Ya(Tb,a);a=Mb(a);b=10/240;for(var c=b/15,d=$jscomp.makeIterator(Gd),f=d.next();!f.done;f=d.next()){f=f.value;var g=f[1]*c,h=f[2]*c;if(f[3]*b<=a.dec&&g<=a.ra&&a.ra<h)return b=Fd[f[0]],new jd(b[0],b[1],a.ra,a.dec)}throw"Unable to find constellation for given coordinates.";};var S;(function(a){a.Penumbral="penumbral";a.Partial="partial";a.Annular="annular";a.Total="total"})(S=e.EclipseKind||(e.EclipseKind=
{}));var Pc=function(a,b,c,d,f,g){this.kind=a;this.obscuration=b;this.peak=c;this.sd_penum=d;this.sd_partial=f;this.sd_total=g};e.LunarEclipseInfo=Pc;var xd=function(a,b,c,d,f,g,h){this.time=a;this.u=b;this.r=c;this.k=d;this.p=f;this.target=g;this.dir=h};e.SearchLunarEclipse=Oc;var Rc=function(a,b,c,d,f,g){this.kind=a;this.obscuration=b;this.peak=c;this.distance=d;this.latitude=f;this.longitude=g};e.GlobalSolarEclipseInfo=Rc;e.NextLunarEclipse=function(a){a=v(a);a=a.AddDays(10);return Oc(a)};e.SearchGlobalSolarEclipse=
Qc;e.NextGlobalSolarEclipse=function(a){a=v(a);a=a.AddDays(10);return Qc(a)};var Vc=function(a,b){this.time=a;this.altitude=b};e.EclipseEvent=Vc;var Xc=function(a,b,c,d,f,g,h){this.kind=a;this.obscuration=b;this.partial_begin=c;this.total_begin=d;this.peak=f;this.total_end=g;this.partial_end=h};e.LocalSolarEclipseInfo=Xc;e.SearchLocalSolarEclipse=Wc;e.NextLocalSolarEclipse=function(a,b){a=v(a);a=a.AddDays(10);return Wc(a,b)};var $c=function(a,b,c,d){this.start=a;this.peak=b;this.finish=c;this.separation=
d};e.TransitInfo=$c;e.SearchTransit=Zc;e.NextTransit=function(a,b){b=v(b);b=b.AddDays(100);return Zc(a,b)};var ra;(function(a){a[a.Invalid=0]="Invalid";a[a.Ascending=1]="Ascending";a[a.Descending=-1]="Descending"})(ra=e.NodeEventKind||(e.NodeEventKind={}));var bd=function(a,b){this.kind=a;this.time=b};e.NodeEventInfo=bd;e.SearchMoonNode=ad;e.NextMoonNode=function(a){var b=a.time.AddDays(10);b=ad(b);switch(a.kind){case ra.Ascending:if(b.kind!==ra.Descending)throw"Internal error: previous node was ascending, but this node was: "+
b.kind;break;case ra.Descending:if(b.kind!==ra.Ascending)throw"Internal error: previous node was descending, but this node was: "+b.kind;break;default:throw"Previous node has an invalid node kind: "+a.kind;}return b};var Ub=function(a,b,c,d){this.ra=a;this.dec=b;this.spin=c;this.north=d};e.AxisInfo=Ub;e.RotationAxis=function(a,b){b=v(b);var c=b.tt,d=c/36525;switch(a){case m.Sun:a=286.13;var f=63.87;c=84.176+14.1844*c;break;case m.Mercury:a=281.0103-.0328*d;f=61.4155-.0049*d;c=329.5988+6.1385108*c+
.01067257*Math.sin(e.DEG2RAD*(174.7910857+4.092335*c))-.00112309*Math.sin(e.DEG2RAD*(349.5821714+8.18467*c))-1.104E-4*Math.sin(e.DEG2RAD*(164.3732571+12.277005*c))-2.539E-5*Math.sin(e.DEG2RAD*(339.1643429+16.36934*c))-5.71E-6*Math.sin(e.DEG2RAD*(153.9554286+20.461675*c));break;case m.Venus:a=272.76;f=67.16;c=160.2-1.4813688*c;break;case m.Earth:return a=xa([0,0,1],b,F.Into2000),a=wa(a,b,F.Into2000),a=new E(a[0],a[1],a[2],b),c=Mb(a),new Ub(c.ra,c.dec,190.41375788700253+360.9856122880876*b.ut,a);case m.Moon:var g=
e.DEG2RAD*(125.045-.0529921*c),h=e.DEG2RAD*(250.089-.1059842*c),l=e.DEG2RAD*(260.008+13.0120009*c),k=e.DEG2RAD*(176.625+13.3407154*c),n=e.DEG2RAD*(357.529+.9856003*c),p=e.DEG2RAD*(311.589+26.4057084*c),q=e.DEG2RAD*(134.963+13.064993*c),t=e.DEG2RAD*(276.617+.3287146*c),y=e.DEG2RAD*(34.226+1.7484877*c),x=e.DEG2RAD*(15.134-.1589763*c),z=e.DEG2RAD*(119.743+.0036096*c),ab=e.DEG2RAD*(239.961+.1643573*c),va=e.DEG2RAD*(25.053+12.9590088*c);a=269.9949+.0031*d-3.8787*Math.sin(g)-.1204*Math.sin(h)+.07*Math.sin(l)-
.0172*Math.sin(k)+.0072*Math.sin(p)-.0052*Math.sin(x)+.0043*Math.sin(va);f=66.5392+.013*d+1.5419*Math.cos(g)+.0239*Math.cos(h)-.0278*Math.cos(l)+.0068*Math.cos(k)-.0029*Math.cos(p)+9E-4*Math.cos(q)+8E-4*Math.cos(x)-9E-4*Math.cos(va);c=38.3213+(13.17635815-1.4E-12*c)*c+3.561*Math.sin(g)+.1208*Math.sin(h)-.0642*Math.sin(l)+.0158*Math.sin(k)+.0252*Math.sin(n)-.0066*Math.sin(p)-.0047*Math.sin(q)-.0046*Math.sin(t)+.0028*Math.sin(y)+.0052*Math.sin(x)+.004*Math.sin(z)+.0019*Math.sin(ab)-.0044*Math.sin(va);
break;case m.Mars:a=317.269202-.10927547*d+6.8E-5*Math.sin(e.DEG2RAD*(198.991226+19139.4819985*d))+2.38E-4*Math.sin(e.DEG2RAD*(226.292679+38280.8511281*d))+5.2E-5*Math.sin(e.DEG2RAD*(249.663391+57420.7251593*d))+9E-6*Math.sin(e.DEG2RAD*(266.18351+76560.636795*d))+.419057*Math.sin(e.DEG2RAD*(79.398797+.5042615*d));f=54.432516-.05827105*d+5.1E-5*Math.cos(e.DEG2RAD*(122.433576+19139.9407476*d))+1.41E-4*Math.cos(e.DEG2RAD*(43.058401+38280.8753272*d))+3.1E-5*Math.cos(e.DEG2RAD*(57.663379+57420.7517205*
d))+5E-6*Math.cos(e.DEG2RAD*(79.476401+76560.6495004*d))+1.591274*Math.cos(e.DEG2RAD*(166.325722+.5042615*d));c=176.049863+350.891982443297*c+1.45E-4*Math.sin(e.DEG2RAD*(129.071773+19140.0328244*d))+1.57E-4*Math.sin(e.DEG2RAD*(36.352167+38281.0473591*d))+4E-5*Math.sin(e.DEG2RAD*(56.668646+57420.929536*d))+1E-6*Math.sin(e.DEG2RAD*(67.364003+76560.2552215*d))+1E-6*Math.sin(e.DEG2RAD*(104.79268+95700.4387578*d))+.584542*Math.sin(e.DEG2RAD*(95.391654+.5042615*d));break;case m.Jupiter:f=e.DEG2RAD*(99.360714+
4850.4046*d);g=e.DEG2RAD*(175.895369+1191.9605*d);h=e.DEG2RAD*(300.323162+262.5475*d);l=e.DEG2RAD*(114.012305+6070.2476*d);k=e.DEG2RAD*(49.511251+64.3*d);a=268.056595-.006499*d+1.17E-4*Math.sin(f)+9.38E-4*Math.sin(g)+.001432*Math.sin(h)+3E-5*Math.sin(l)+.00215*Math.sin(k);f=64.495303+.002413*d+5E-5*Math.cos(f)+4.04E-4*Math.cos(g)+6.17E-4*Math.cos(h)-1.3E-5*Math.cos(l)+9.26E-4*Math.cos(k);c=284.95+870.536*c;break;case m.Saturn:a=40.589-.036*d;f=83.537-.004*d;c=38.9+810.7939024*c;break;case m.Uranus:a=
257.311;f=-15.175;c=203.81-501.1600928*c;break;case m.Neptune:d=e.DEG2RAD*(357.85+52.316*d);a=299.36+.7*Math.sin(d);f=43.46-.51*Math.cos(d);c=249.978+541.1397757*c-.48*Math.sin(d);break;case m.Pluto:a=132.993;f=-6.163;c=302.695+56.3625225*c;break;default:throw"Invalid body: "+a;}d=f*e.DEG2RAD;g=a*e.DEG2RAD;h=Math.cos(d);b=new E(h*Math.cos(g),h*Math.sin(g),Math.sin(d),b);return new Ub(a/15,f,c,b)};e.LagrangePoint=function(a,b,c,d){var f=v(b);b=C(c);var g=C(d);c===m.Earth&&d===m.Moon?(c=new I(0,0,0,
0,0,0,f),d=Ra(f)):(c=mb(c,f),d=mb(d,f));return cd(a,c,b,d,g)};e.LagrangePointFast=cd;var H=function(a,b,c){b=v(b);this.originBody=a;for(var d=$jscomp.makeIterator(c),f=d.next();!f.done;f=d.next())if(f.value.t.tt!==b.tt)throw"Inconsistent times in bodyStates";d=[];f=H.CalcSolarSystem(b);this.curr=new kd(b,f,d);a=this.InternalBodyState(a);c=$jscomp.makeIterator(c);for(f=c.next();!f.done;f=c.next()){var g=f.value;f=new B(g.x+a.r.x,g.y+a.r.y,g.z+a.r.z);g=new B(g.vx+a.v.x,g.vy+a.v.y,g.vz+a.v.z);var h=
B.zero();d.push(new Ua(b.tt,f,g,h))}this.CalcBodyAccelerations();this.prev=this.Duplicate()};H.prototype.Update=function(a){a=v(a);var b=a.tt-this.curr.time.tt;if(0===b)this.prev=this.Duplicate();else{this.Swap();this.curr.time=a;this.curr.gravitators=H.CalcSolarSystem(a);for(var c=0;c<this.curr.bodies.length;++c){var d=this.prev.bodies[c];this.curr.bodies[c].r=Ca(b,d.r,d.v,d.a)}this.CalcBodyAccelerations();for(c=0;c<this.curr.bodies.length;++c){d=this.prev.bodies[c];var f=this.curr.bodies[c],g=d.a.mean(f.a);
f.tt=a.tt;f.r=Ca(b,d.r,d.v,g);f.v=Eb(b,d.v,g)}this.CalcBodyAccelerations()}b=[];c=this.InternalBodyState(this.originBody);d=$jscomp.makeIterator(this.curr.bodies);for(f=d.next();!f.done;f=d.next())f=f.value,b.push(new I(f.r.x-c.r.x,f.r.y-c.r.y,f.r.z-c.r.z,f.v.x-c.v.x,f.v.y-c.v.y,f.v.z-c.v.z,a));return b};H.prototype.Swap=function(){var a=this.curr;this.curr=this.prev;this.prev=a};H.prototype.SolarSystemBodyState=function(a){a=this.InternalBodyState(a);var b=this.InternalBodyState(this.originBody);
return pa(a.sub(b),this.curr.time)};H.prototype.InternalBodyState=function(a){if(a===m.SSB)return new X(this.curr.time.tt,B.zero(),B.zero());var b=this.curr.gravitators[a];if(b)return b;throw"Invalid body: "+a;};H.CalcSolarSystem=function(a){var b={},c=new X(a.tt,B.zero(),B.zero());b[m.Mercury]=R(c,a.tt,m.Mercury,4.912547451450812E-11);b[m.Venus]=R(c,a.tt,m.Venus,7.243452486162703E-10);b[m.Earth]=R(c,a.tt,m.Earth,8.997011346712498E-10);b[m.Mars]=R(c,a.tt,m.Mars,9.549535105779258E-11);b[m.Jupiter]=
R(c,a.tt,m.Jupiter,2.825345909524226E-7);b[m.Saturn]=R(c,a.tt,m.Saturn,8.459715185680659E-8);b[m.Uranus]=R(c,a.tt,m.Uranus,1.292024916781969E-8);b[m.Neptune]=R(c,a.tt,m.Neptune,1.524358900784276E-8);for(var d in b)b[d].r.decr(c.r),b[d].v.decr(c.v);b[m.Sun]=new X(a.tt,c.r.neg(),c.v.neg());return b};H.prototype.CalcBodyAccelerations=function(){for(var a=$jscomp.makeIterator(this.curr.bodies),b=a.next();!b.done;b=a.next())b=b.value,b.a=B.zero(),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Sun].r,
2.959122082855911E-4),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Mercury].r,4.912547451450812E-11),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Venus].r,7.243452486162703E-10),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Earth].r,8.997011346712498E-10),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Mars].r,9.549535105779258E-11),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Jupiter].r,2.825345909524226E-7),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Saturn].r,8.459715185680659E-8),
H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Uranus].r,1.292024916781969E-8),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Neptune].r,1.524358900784276E-8)};H.AddAcceleration=function(a,b,c,d){var f=c.x-b.x,g=c.y-b.y;b=c.z-b.z;c=f*f+g*g+b*b;d/=c*Math.sqrt(c);a.x+=f*d;a.y+=g*d;a.z+=b*d};H.prototype.Duplicate=function(){var a={};for(b in this.curr.gravitators)a[b]=this.curr.gravitators[b].clone();var b=[];for(var c=$jscomp.makeIterator(this.curr.bodies),d=c.next();!d.done;d=c.next())b.push(d.value.clone());
return new kd(this.curr.time,a,b)};$jscomp.global.Object.defineProperties(H.prototype,{OriginBody:{configurable:!0,enumerable:!0,get:function(){return this.originBody}},Time:{configurable:!0,enumerable:!0,get:function(){return this.curr.time}}});e.GravitySimulator=H;var kd=function(a,b,c){this.time=a;this.gravitators=b;this.bodies=c}},{}]},{},[1])(1)});

;
/* Jothidam engine — South Indian Vedic calculations (Lahiri ayanamsa, whole-sign houses)
   Works in the browser (global Astronomy) and in Node (require('astronomy-engine')). */
(function (root) {
  const A = (typeof Astronomy !== 'undefined') ? Astronomy : require('astronomy-engine');
  const norm = x => ((x % 360) + 360) % 360;
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;

  // ---------- reference data ----------
  const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  const RASI_LORD = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
  const DASA_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];
  const DASA_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  const EXALT = { Sun: 0, Moon: 1, Mars: 9, Mercury: 5, Jupiter: 3, Venus: 11, Saturn: 6, Rahu: 1, Ketu: 7 };
  const DEBIL = { Sun: 6, Moon: 7, Mars: 3, Mercury: 11, Jupiter: 9, Venus: 5, Saturn: 0, Rahu: 7, Ketu: 1 };
  const OWN = { Sun: [4], Moon: [3], Mars: [0, 7], Mercury: [2, 5], Jupiter: [8, 11], Venus: [1, 6], Saturn: [9, 10], Rahu: [], Ketu: [] };

  // ---------- time helpers ----------
  // Offset (minutes) of an IANA zone at a given UTC instant, using the browser/Node tz database.
  function tzOffsetMinutes(zone, utcMs) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = {}; f.formatToParts(new Date(utcMs)).forEach(x => p[x.type] = x.value);
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((asUtc - utcMs) / 60000);
  }
  // Local wall time (y,m,d,h,mi) in zone -> UTC ms. Offset in minutes may be given directly instead.
  function localToUtc(y, m, d, h, mi, zoneOrOffset) {
    const wall = Date.UTC(y, m - 1, d, h, mi);
    if (typeof zoneOrOffset === 'number') return { utc: wall - zoneOrOffset * 60000, offset: zoneOrOffset };
    let off = tzOffsetMinutes(zoneOrOffset, wall);
    let utc = wall - off * 60000;
    const off2 = tzOffsetMinutes(zoneOrOffset, utc);
    if (off2 !== off) { off = off2; utc = wall - off * 60000; }
    return { utc, offset: off };
  }

  // ---------- astronomy ----------
  function julianCenturies(date) { return (date.getTime() / 86400000 + 2440587.5 - 2451545.0) / 36525; }

  // Lahiri (Chitrapaksha) ayanamsa — anchored to 23°51'25" at J2000 with IAU precession rate.
  function ayanamsa(date) {
    const T = julianCenturies(date);
    return 23.85694 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
  }
  function meanObliquity(date) {
    const T = julianCenturies(date);
    return 23.439291 - 0.0130042 * T - 1.64e-7 * T * T + 5.04e-7 * T * T * T;
  }
  function meanNode(date) {
    const T = julianCenturies(date);
    return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441);
  }
  function trueNode(t) {
    const st = A.GeoMoonState(t);
    const r = A.Ecliptic(new A.Vector(st.x, st.y, st.z, t)).vec;
    const v = A.Ecliptic(new A.Vector(st.vx, st.vy, st.vz, t)).vec;
    const hx = r.y * v.z - r.z * v.y, hy = r.z * v.x - r.x * v.z;
    return norm(Math.atan2(hx, -hy) * R2D);
  }
  function tropicalLongitudes(date, nodeType) {
    const t = A.MakeTime(date);
    const out = {};
    out.Sun = A.SunPosition(t).elon;
    out.Moon = A.EclipticGeoMoon(t).lon;
    const map = { Mars: A.Body.Mars, Mercury: A.Body.Mercury, Jupiter: A.Body.Jupiter, Venus: A.Body.Venus, Saturn: A.Body.Saturn };
    for (const k in map) out[k] = A.Ecliptic(A.GeoVector(map[k], t, true)).elon;
    out.Rahu = nodeType === 'true' ? trueNode(t) : meanNode(date);
    out.Ketu = norm(out.Rahu + 180);
    // Convert from true equinox of date to mean equinox (removes nutation), matching Swiss Ephemeris / Drik sidereal positions
    const dpsi = A.e_tilt(t).dpsi / 3600;
    for (const k in out) if (k !== 'Rahu' && k !== 'Ketu' || nodeType === 'true') out[k] = norm(out[k] - dpsi);
    return out;
  }
  function ascendantTropical(date, lat, lon) {
    const t = A.MakeTime(date), tilt = A.e_tilt(t);
    const gast = A.SiderealTime(t); // hours, apparent
    const ramc = norm(gast * 15 + lon) * D2R;
    const eps = tilt.tobl * D2R, phi = lat * D2R;
    const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
    return norm(asc * R2D - tilt.dpsi / 3600);
  }

  // ---------- chart ----------
  function dignity(p, sign) {
    if (EXALT[p] === sign) return 'exalted';
    if (DEBIL[p] === sign) return 'debilitated';
    if (OWN[p].includes(sign)) return 'own';
    return '';
  }
  function navamsaSign(lon) { return Math.floor(lon / (30 / 9)) % 12; }
  function nakInfo(lon) {
    const span = 360 / 27;
    const idx = Math.floor(lon / span);
    const within = lon - idx * span;
    return { index: idx, pada: Math.floor(within / (span / 4)) + 1, fraction: within / span };
  }

  function computeChart({ y, m, d, h, mi, lat, lon, zone, offsetMinutes, nodeType, marsHouses }) {
    nodeType = nodeType === 'true' ? 'true' : 'mean';
    const { utc, offset } = localToUtc(y, m, d, h, mi, offsetMinutes != null ? offsetMinutes : zone);
    const date = new Date(utc);
    const ay = ayanamsa(date);
    const trop = tropicalLongitudes(date, nodeType);
    const tropNext = tropicalLongitudes(new Date(utc + 86400000), nodeType);
    const ascSid = norm(ascendantTropical(date, lat, lon) - ay);
    const lagnaSign = Math.floor(ascSid / 30);

    const planets = PLANETS.map(p => {
      const L = norm(trop[p] - ay);
      const sign = Math.floor(L / 30);
      let delta = norm(tropNext[p] - trop[p]); if (delta > 180) delta -= 360;
      const retro = (p === 'Rahu' || p === 'Ketu') ? true : (p !== 'Sun' && p !== 'Moon' && delta < 0);
      const nk = nakInfo(L);
      return {
        name: p, lon: L, sign, deg: L - sign * 30, house: ((sign - lagnaSign + 12) % 12) + 1,
        nakshatra: nk.index, pada: nk.pada, navamsa: navamsaSign(L), retro, dignity: dignity(p, sign)
      };
    });
    const P = Object.fromEntries(planets.map(p => [p.name, p]));
    const lagnaNk = nakInfo(ascSid);
    const lagna = { lon: ascSid, sign: lagnaSign, deg: ascSid - lagnaSign * 30, nakshatra: lagnaNk.index, pada: lagnaNk.pada, navamsa: navamsaSign(ascSid) };

    // Combustion (within classical orbs of the Sun)
    const ORB = { Moon: 12, Mars: 17, Mercury: 14, Jupiter: 11, Venus: 10, Saturn: 15 };
    planets.forEach(p => {
      if (ORB[p.name]) { let dd = Math.abs(p.lon - P.Sun.lon); if (dd > 180) dd = 360 - dd; p.combust = dd < ORB[p.name]; }
    });

    const moon = P.Moon, sun = P.Sun;
    const nk = nakInfo(moon.lon);
    const dasa = vimshottari(nk, utc);
    const panchang = panchanga(sun.lon, moon.lon, y, m, d);
    const tamil = tamilCalendar(utc, offset, lat, lon);
    panchang.weekday = tamil.weekday;
    const malayalam = malayalamCalendar(utc, offset, lat, lon);
    const lunar = lunarCalendar(utc);
    const doshas = doshaChecks(P, lagna, marsHouses);

    return {
      input: { y, m, d, h, mi, lat, lon, zone, offsetMinutes: offset }, utc, ayanamsa: ay,
      lagna, planets, rasi: moon.sign, nakshatra: nk.index, pada: nk.pada,
      tamilMonth: tamil.month, tamil, malayalam, lunar, nodeType, dasa, panchang, doshas
    };
  }

  // ---------- Vimshottari dasa ----------
  const YEAR_MS = 365.25 * 86400000;
  function vimshottari(nk, birthUtc) {
    const startLordIdx = nk.index % 9;
    const lord0 = DASA_LORDS[startLordIdx];
    const balanceYears = DASA_YEARS[lord0] * (1 - nk.fraction);
    // Start of the first mahadasa (theoretical, before birth)
    let t = birthUtc - (DASA_YEARS[lord0] - balanceYears) * YEAR_MS;
    const periods = [];
    for (let i = 0; i < 18; i++) { // two full cycles covers any lifetime
      const lord = DASA_LORDS[(startLordIdx + i) % 9];
      const len = DASA_YEARS[lord] * YEAR_MS;
      const md = { lord, start: t, end: t + len, bhuktis: [] };
      let bt = t;
      for (let j = 0; j < 9; j++) {
        const bl = DASA_LORDS[(DASA_LORDS.indexOf(lord) + j) % 9];
        const blen = DASA_YEARS[lord] * DASA_YEARS[bl] / 120 * YEAR_MS;
        md.bhuktis.push({ lord: bl, start: bt, end: bt + blen });
        bt += blen;
      }
      periods.push(md);
      t += len;
      if (t > birthUtc + 120 * YEAR_MS) break;
    }
    return { balance: { lord: lord0, years: balanceYears }, periods };
  }
  function currentDasa(dasa, atMs) {
    const md = dasa.periods.find(p => atMs >= p.start && atMs < p.end);
    if (!md) return null;
    const bh = md.bhuktis.find(b => atMs >= b.start && atMs < b.end);
    return { md, bh };
  }

  // ---------- Panchangam ----------
  function panchanga(sunL, moonL, y, m, d) {
    const diff = norm(moonL - sunL);
    const tithi = Math.floor(diff / 12); // 0..29
    const yoga = Math.floor(norm(sunL + moonL) / (360 / 27));
    const k = Math.floor(diff / 6); // 0..59
    let karana;
    if (k === 0) karana = 10; else if (k >= 57) karana = 7 + (k - 57); else karana = (k - 1) % 7;
    const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    return { tithi, paksha: tithi < 15 ? 'shukla' : 'krishna', yoga, karana, weekday };
  }


  // ---------- Tamil calendar (sunrise-based day, sankranti-before-sunset rule) ----------
  function siderealSun(ms) {
    const d = new Date(ms), t = A.MakeTime(d);
    return norm(A.SunPosition(t).elon - A.e_tilt(t).dpsi / 3600 - ayanamsa(d));
  }
  function tamilCalendar(utc, offset, lat, lon) {
    const obs = new A.Observer(lat, lon, 0), DAY = 86400000;
    const localMidnight = ms => { const l = ms + offset * 60000; return l - (((l % DAY) + DAY) % DAY) - offset * 60000; };
    const riseSet = (dir, fromMs) => { const r = A.SearchRiseSet(A.Body.Sun, obs, dir, new Date(fromMs), 1.2); return r ? r.date.getTime() : null; };
    let d0 = localMidnight(utc);
    let rise = riseSet(+1, d0);
    let beforeSunrise = false;
    if (rise != null && utc < rise) { beforeSunrise = true; d0 -= DAY; rise = riseSet(+1, d0); }
    const sunriseOk = rise != null;
    if (!sunriseOk) rise = d0 + 6 * 3600000; // polar fallback
    const set = riseSet(-1, rise) ?? (d0 + 18 * 3600000);
    // Tamil month = Sun's sign at sunset of the Tamil day
    const month = Math.floor(siderealSun(set) / 30);
    let a = set, b;
    for (let i = 0; i < 40; i++) { b = a; a -= DAY; if (Math.floor(siderealSun(a) / 30) !== month) break; }
    for (let i = 0; i < 40; i++) { const mid = (a + b) / 2; if (Math.floor(siderealSun(mid) / 30) === month) b = mid; else a = mid; }
    const sankranti = b;
    let start = localMidnight(sankranti);
    const ssOnStart = riseSet(-1, start + 3 * 3600000) ?? (start + 18 * 3600000);
    if (sankranti > ssOnStart) start += DAY;
    const date = Math.round((d0 - start) / DAY) + 1;
    const loc = new Date(d0 + offset * 60000 + 12 * 3600000);
    let gy = loc.getUTCFullYear();
    if (loc.getUTCMonth() + 1 <= 4 && month >= 8) gy -= 1;
    const year = (((gy - 1987) % 60) + 60) % 60;
    const naz = (utc - rise) / 60000 / 24;
    return {
      year, month, date, weekday: loc.getUTCDay(), sunrise: rise, sunset: set, sunriseOk, beforeSunrise,
      nazhigai: Math.floor(naz), vinadi: Math.floor((naz - Math.floor(naz)) * 60), sankranti
    };
  }


  // ---------- Malayalam (Kollavarsham) solar calendar ----------
  // A month starts on the civil day of the sankranti when it falls before 3/5 of that day's daylight
  // (before Aparahna); otherwise on the next day.
  function malayalamCalendar(utc, offset, lat, lon) {
    const obs = new A.Observer(lat, lon, 0), DAY = 86400000;
    const localMidnight = ms => { const l = ms + offset * 60000; return l - (((l % DAY) + DAY) % DAY) - offset * 60000; };
    const riseSet = (dir, fromMs) => { const r = A.SearchRiseSet(A.Body.Sun, obs, dir, new Date(fromMs), 1.2); return r ? r.date.getTime() : null; };
    const threshold = d => { const r = riseSet(+1, d) ?? d + 6 * 3600000; const st = riseSet(-1, r) ?? d + 18 * 3600000; return r + 0.6 * (st - r); };
    let d0 = localMidnight(utc);
    const rise = riseSet(+1, d0);
    if (rise != null && utc < rise) d0 -= DAY; // Hindu day runs sunrise to sunrise
    const month = Math.floor(siderealSun(threshold(d0)) / 30);
    let a = threshold(d0), b;
    for (let i = 0; i < 40; i++) { b = a; a -= DAY; if (Math.floor(siderealSun(a) / 30) !== month) break; }
    for (let i = 0; i < 40; i++) { const mid = (a + b) / 2; if (Math.floor(siderealSun(mid) / 30) === month) b = mid; else a = mid; }
    let start = localMidnight(b);
    if (b > threshold(start)) start += DAY;
    const date = Math.round((d0 - start) / DAY) + 1;
    const loc = new Date(d0 + offset * 60000 + 12 * 3600000);
    const gy = loc.getUTCFullYear(), gm = loc.getUTCMonth() + 1;
    const kollam = (month >= 4 && month <= 8 && !(month === 8 && gm <= 2)) ? gy - 824 : gy - 825;
    return { year: kollam, month, date, weekday: loc.getUTCDay() };
  }

  // ---------- Lunar (amanta / purnimanta) calendar ----------
  // Amanta month = named from the Sun's sign at the new moon that starts it; no sankranti between two new moons = adhika.
  function lunarCalendar(ms) {
    const DAY = 86400000;
    const pr = A.SearchMoonPhase(0, new Date(ms), -35);
    const prev = pr ? pr.date.getTime() : ms;
    const nx = A.SearchMoonPhase(0, new Date(prev + DAY), 35);
    const next = nx ? nx.date.getTime() : prev + 29.53 * DAY;
    const s1 = Math.floor(siderealSun(prev) / 30), s2 = Math.floor(siderealSun(next) / 30);
    const adhika = s1 === s2;
    const amanta = (s1 + 1) % 12; // 0 = Chaitra … 11 = Phalguna
    const x = siderealSunMoon(ms);
    const tithi = Math.floor(norm(x.moon - x.sun) / 12);
    const krishna = tithi >= 15;
    const purnimanta = krishna ? (amanta + 1) % 12 : amanta;
    const yStart = new Date(prev - amanta * 29.530589 * DAY).getUTCFullYear();
    return {
      amanta, purnimanta, adhika, tithi, paksha: krishna ? 'krishna' : 'shukla',
      shaka: yStart - 78, vikram: yStart + 57, samvatsara: (((yStart - 1987) % 60) + 60) % 60
    };
  }

  // ---------- Current transits (Gochara) from the Moon sign ----------
  function transits(chart, atMs) {
    const d = new Date(atMs), ay = ayanamsa(d), trop = tropicalLongitudes(d, chart.nodeType);
    return ['Saturn', 'Jupiter', 'Rahu', 'Ketu'].map(p => {
      const L = norm(trop[p] - ay), sign = Math.floor(L / 30);
      return { name: p, sign, fromMoon: ((sign - chart.rasi + 12) % 12) + 1, fromLagna: ((sign - chart.lagna.sign + 12) % 12) + 1 };
    });
  }
  function saturnPhase(fromMoon) {
    if ([12, 1, 2].includes(fromMoon)) return { key: 'sadeSati', part: fromMoon === 12 ? 1 : fromMoon === 1 ? 2 : 3 };
    if (fromMoon === 8) return { key: 'ashtama' };
    if (fromMoon === 4) return { key: 'ardhashtama' };
    if (fromMoon === 7) return { key: 'kandaka' };
    return null;
  }


  // ---------- Daily panchangam (for a place and local date) ----------
  function siderealSunMoon(ms) {
    const d = new Date(ms), t = A.MakeTime(d), ay = ayanamsa(d), dpsi = A.e_tilt(t).dpsi / 3600;
    return { sun: norm(A.SunPosition(t).elon - dpsi - ay), moon: norm(A.EclipticGeoMoon(t).lon - dpsi - ay) };
  }
  const ANGA = {
    tithi: ms => { const x = siderealSunMoon(ms); return Math.floor(norm(x.moon - x.sun) / 12); },
    nakshatra: ms => Math.floor(siderealSunMoon(ms).moon / (360 / 27)),
    yoga: ms => { const x = siderealSunMoon(ms); return Math.floor(norm(x.sun + x.moon) / (360 / 27)); }
  };
  function angaEnd(kind, fromMs) {
    const f = ANGA[kind], v0 = f(fromMs);
    let a = fromMs, b = fromMs, step = 2 * 3600000;
    for (let i = 0; i < 40; i++) { b += step; if (f(b) !== v0) break; a = b; }
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (f(m) === v0) a = m; else b = m; }
    return b;
  }
  function dailyPanchang({ y, m, d, lat, lon, zone }) {
    const noon = localToUtc(y, m, d, 12, 0, zone).utc;
    const offset = tzOffsetMinutes(zone, noon);
    const obs = new A.Observer(lat, lon, 0);
    const mid = localToUtc(y, m, d, 0, 0, zone).utc;
    const r = A.SearchRiseSet(A.Body.Sun, obs, +1, new Date(mid), 1);
    const sunrise = r ? r.date.getTime() : mid + 6 * 3600000;
    const st = A.SearchRiseSet(A.Body.Sun, obs, -1, new Date(sunrise), 1);
    const sunset = st ? st.date.getTime() : mid + 18 * 3600000;
    const r2 = A.SearchRiseSet(A.Body.Sun, obs, +1, new Date(sunset), 1);
    const nextRise = r2 ? r2.date.getTime() : sunrise + 86400000;
    const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const part = (sunset - sunrise) / 8;
    const seg = n => ({ start: sunrise + (n - 1) * part, end: sunrise + n * part });
    const RAHU = [8, 2, 7, 5, 6, 4, 3], YAMA = [5, 4, 3, 2, 1, 7, 6], GULI = [7, 6, 5, 4, 3, 2, 1];
    const list = kind => {
      const out = []; let t0 = sunrise;
      for (let i = 0; i < 3 && t0 < nextRise; i++) { const v = ANGA[kind](t0 + 1000); const e = angaEnd(kind, t0 + 1000); out.push({ index: v, end: e }); t0 = e; }
      return out;
    };
    const x = siderealSunMoon(sunrise);
    const k = Math.floor(norm(x.moon - x.sun) / 6);
    let karana; if (k === 0) karana = 10; else if (k >= 57) karana = 7 + (k - 57); else karana = (k - 1) % 7;
    const tamil = tamilCalendar(sunrise + 3600000, offset, lat, lon);
    const malayalam = malayalamCalendar(sunrise + 3600000, offset, lat, lon);
    const lunar = lunarCalendar(sunrise + 60000);
    const muhurta = (sunset - sunrise) / 15;
    const abhijit = { start: sunrise + 7 * muhurta, end: sunrise + 8 * muhurta };
    // moonrise and moonset within the local calendar day (the Moon skips one of them about once a month)
    const dayEnd = localToUtc(y, m, d + 1, 0, 0, zone).utc;
    const moonEv = dir => { const r = A.SearchRiseSet(A.Body.Moon, obs, dir, new Date(mid), 1); const ms = r ? r.date.getTime() : null; return ms && ms < dayEnd ? ms : null; };
    const moonrise = moonEv(+1), moonset = moonEv(-1);
    return {
      offset, sunrise, sunset, nextRise, weekday, tamil, malayalam, lunar, karana, moonrise, moonset,
      moonSign: Math.floor(x.moon / 30), sunSign: Math.floor(x.sun / 30),
      tithi: list('tithi'), nakshatra: list('nakshatra'), yoga: list('yoga'),
      rahu: seg(RAHU[weekday]), yama: seg(YAMA[weekday]), gulika: seg(GULI[weekday]), abhijit
    };
  }

  // ---------- Doshas ----------
  // marsHouses: South Indian rule [2,4,7,8,12] (default); North Indian Manglik rule [1,4,7,8,12]
  function doshaChecks(P, lagna, marsHouses) {
    const mars = P.Mars;
    const fromLagna = ((mars.sign - lagna.sign + 12) % 12) + 1;
    const fromMoon = ((mars.sign - P.Moon.sign + 12) % 12) + 1;
    const BAD = Array.isArray(marsHouses) && marsHouses.length ? marsHouses : [2, 4, 7, 8, 12];
    // Classical cancellations by Mars' sign for each house
    const CANCEL = { 1: [0, 4], 2: [2, 5], 4: [0, 7], 7: [3, 9], 8: [8, 11], 12: [1, 6] };
    const cancelledBy = h => mars.dignity === 'own' || mars.dignity === 'exalted' || (CANCEL[h] || []).includes(mars.sign);
    const refs = [['lagna', fromLagna], ['moon', fromMoon]].filter(r => BAD.includes(r[1]));
    const active = refs.filter(r => !cancelledBy(r[1]));
    const chevvai = { houses: BAD, present: refs.length > 0, effective: active.length > 0, refs: refs.map(r => ({ from: r[0], house: r[1], cancelled: cancelledBy(r[1]) })) };

    const rahuH = P.Rahu.house, ketuH = P.Ketu.house;
    const rk = [1, 2, 7, 8];
    const rahuKetu = { present: rk.includes(rahuH) || rk.includes(ketuH), rahuHouse: rahuH, ketuHouse: ketuH };

    // Kala Sarpa: all seven planets on one side of the Rahu–Ketu axis
    const side = p => norm(P[p].lon - P.Rahu.lon) < 180;
    const seven = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
    const s = seven.map(side);
    const kalaSarpa = s.every(x => x) || s.every(x => !x);
    return { chevvai, rahuKetu, kalaSarpa };
  }

  // ---------- 10 Porutham ----------
  const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0]; // 0 Deva 1 Manushya 2 Rakshasa
  // Yoni animal ids: 0 Horse 1 Elephant 2 Goat 3 Serpent 4 Dog 5 Cat 6 Rat 7 Cow 8 Buffalo 9 Tiger 10 Deer 11 Monkey 12 Mongoose 13 Lion
  const YONI = [[0, 'M'], [1, 'M'], [2, 'F'], [3, 'M'], [3, 'F'], [4, 'F'], [5, 'F'], [2, 'M'], [5, 'M'], [6, 'M'], [6, 'F'], [7, 'M'], [8, 'F'], [9, 'F'], [8, 'M'], [9, 'M'], [10, 'F'], [10, 'M'], [4, 'M'], [11, 'M'], [12, 'M'], [11, 'F'], [13, 'F'], [0, 'F'], [13, 'M'], [7, 'F'], [1, 'F']];
  const YONI_ENEMY = [[0, 8], [1, 13], [2, 11], [3, 12], [4, 10], [5, 6], [7, 9]];
  // Rajju: 0 Siro(head) 1 Kanta(neck) 2 Udara(navel) 3 Kati(waist) 4 Pada(feet)
  const RAJJU = [4, 3, 2, 1, 0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 1, 2, 3, 4];
  const VEDHA = [[0, 17], [1, 16], [2, 15], [3, 14], [5, 21], [6, 20], [7, 19], [8, 18], [9, 26], [10, 25], [11, 24], [12, 23], [4, 22], [22, 13], [4, 13]];
  const VASYA = { 0: [4, 7], 1: [3, 6], 2: [5], 3: [7, 8], 4: [9], 5: [1, 11], 6: [9], 7: [3, 5], 8: [11], 9: [10], 10: [11], 11: [9] }; // girl's rasi -> boy's rasi (Tamil list)
  const FRIENDS = {
    Sun: { f: ['Moon', 'Mars', 'Jupiter'], e: ['Venus', 'Saturn'] },
    Moon: { f: ['Sun', 'Mercury'], e: [] },
    Mars: { f: ['Sun', 'Moon', 'Jupiter'], e: ['Mercury'] },
    Mercury: { f: ['Sun', 'Venus'], e: ['Moon'] },
    Jupiter: { f: ['Sun', 'Moon', 'Mars'], e: ['Mercury', 'Venus'] },
    Venus: { f: ['Mercury', 'Saturn'], e: ['Sun', 'Moon'] },
    Saturn: { f: ['Mercury', 'Venus'], e: ['Sun', 'Moon', 'Mars'] }
  };
  const rel = (a, b) => FRIENDS[a].f.includes(b) ? 'friend' : FRIENDS[a].e.includes(b) ? 'enemy' : 'neutral';
  const SAME_STAR_GOOD = [3, 5, 7, 9, 12, 21]; // Rohini, Thiruvathirai, Poosam, Magam, Hastham, Thiruvonam
  const EKA_RASI_OK = [0, 2, 3, 9, 12, 14, 19, 23]; // same-rasi stars acceptable either order

  // result codes: 'good' (1), 'medium' (0.5), 'bad' (0)
  function porutham(girl, boy) {
    const gs = girl.nakshatra, bs = boy.nakshatra, gr = girl.rasi, br = boy.rasi;
    const n = ((bs - gs + 27) % 27) + 1;      // count girl → boy star (inclusive)
    const r = ((br - gr + 12) % 12) + 1;      // count girl → boy rasi (inclusive)
    const res = [];

    // 1 Dinam — good counts 2,4,6,8,9,11,13,15,18,20,24,26; 12/14/16 average except one pada; 27 rejected
    let dina;
    const bp = boy.pada || 0;
    if (n === 1) dina = SAME_STAR_GOOD.includes(gs) ? 'good' : 'medium';
    else if ([2, 4, 6, 8, 9, 11, 13, 15, 18, 20, 24, 26].includes(n)) dina = 'good';
    else if ((n === 12 && bp !== 1) || (n === 14 && bp !== 4) || (n === 16 && bp !== 3)) dina = 'medium';
    else dina = 'bad';
    res.push({ key: 'dinam', result: dina, detail: { count: n } });

    // 2 Ganam
    const gg = GANA[gs], bg = GANA[bs];
    let gana;
    if (gg === bg) gana = 'good';                 // same gana
    else if (bg === 2) gana = 'bad';               // boy Rakshasa, girl Deva/Manushya
    else gana = 'medium';                          // Deva–Manushya either way, or girl Rakshasa
    res.push({ key: 'ganam', result: gana, detail: { girl: gg, boy: bg } });

    // 3 Mahendram
    res.push({ key: 'mahendram', result: [4, 7, 10, 13, 16, 19, 22, 25].includes(n) ? 'good' : 'bad', detail: { count: n } });

    // 4 Stree Deergham
    res.push({ key: 'streeDeergham', result: n > 13 ? 'good' : n > 7 ? 'medium' : 'bad', detail: { count: n } });

    // 5 Yoni
    const [ga, gsx] = YONI[gs], [ba, bsx] = YONI[bs];
    const enemy = YONI_ENEMY.some(([x, y]) => (x === ga && y === ba) || (x === ba && y === ga));
    let yoni;
    if (enemy) yoni = 'bad';
    else if (ga === ba) yoni = (gsx !== bsx) ? 'good' : 'medium';
    else yoni = (bsx === 'M' && gsx === 'F') ? 'good' : 'medium';
    res.push({ key: 'yoni', result: yoni, detail: { girl: ga, boy: ba, enemy } });

    // 6 Rasi — 7th best; 3,4,5,9,10,11 good; 2,6,8,12 not matching; same rasi good if boy's star is ahead
    let rasi;
    if ([2, 6, 8, 12].includes(r)) rasi = 'bad';
    else if (r === 1) rasi = gs === bs ? 'medium' : (bs > gs || EKA_RASI_OK.includes(gs) ? 'good' : 'bad');
    else rasi = 'good';
    res.push({ key: 'rasi', result: rasi, detail: { count: r } });

    // 7 Rasi Adhipathi
    const gl = RASI_LORD[gr], bl = RASI_LORD[br];
    let adh;
    if (gl === bl) adh = 'good';
    else {
      const a = rel(gl, bl), b = rel(bl, gl);
      if (a === 'enemy' || b === 'enemy') adh = 'bad';
      else if (a === 'friend' && b === 'friend') adh = 'good';
      else adh = 'medium';
    }
    res.push({ key: 'rasiAdhipathi', result: adh, detail: { girl: gl, boy: bl } });

    // 8 Vasyam — boy's rasi vasya to girl's: good; only the reverse: average
    const vas = (VASYA[gr] || []).includes(br) ? 'good' : (VASYA[br] || []).includes(gr) ? 'medium' : 'bad';
    res.push({ key: 'vasyam', result: vas, detail: {} });

    // 9 Rajju
    const rajjuBad = RAJJU[gs] === RAJJU[bs];
    res.push({ key: 'rajju', result: rajjuBad ? 'bad' : 'good', detail: { girl: RAJJU[gs], boy: RAJJU[bs] }, critical: true });

    // 10 Vedhai
    const vedhaBad = VEDHA.some(([x, y]) => (x === gs && y === bs) || (x === bs && y === gs));
    res.push({ key: 'vedhai', result: vedhaBad ? 'bad' : 'good', detail: {}, critical: true });

    const score = res.reduce((s, x) => s + (x.result === 'good' ? 1 : x.result === 'medium' ? 0.5 : 0), 0);
    const criticalFail = rajjuBad || vedhaBad;
    let verdict;
    if (criticalFail) verdict = 'notRecommended';
    else if (score >= 7) verdict = 'excellent';
    else if (score >= 5.5) verdict = 'good';
    else if (score >= 4) verdict = 'average';
    else verdict = 'weak';
    return { items: res, score, verdict, criticalFail };
  }


  // ---------- Ashtakoota (Guna Milan, 36 points) ----------
  const VARNA = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4]; // 4 Brahmin, 3 Kshatriya, 2 Vaishya, 1 Shudra
  // 0 Chatushpada 1 Manava 2 Jalachara 3 Vanachara 4 Keeta
  const vashyaGroup = (sign, deg) => [0, 0, 1, 2, 3, 1, 1, 4, deg < 15 ? 1 : 0, deg < 15 ? 0 : 2, 1, 2][sign];
  const VASHYA_PTS = [[2, 1, 1, 0.5, 1], [1, 2, 0.5, 0, 1], [1, 0.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]]; // [boy][girl]
  const YONI_PTS = [
    [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1], [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
    [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
    [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
    [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
    [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4]];
  const GANA_PTS = [[6, 6, 1], [5, 6, 0], [1, 0, 6]]; // [boy][girl], 0 Deva 1 Manushya 2 Rakshasa
  const NADI = [0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0, 0, 1, 2]; // 0 Aadi 1 Madhya 2 Antya
  function ashtakoota(girl, boy) {
    const gm = girl.planets.find(p => p.name === 'Moon'), bm = boy.planets.find(p => p.name === 'Moon');
    const gs = girl.nakshatra, bs = boy.nakshatra, gr = girl.rasi, br = boy.rasi;
    const items = [];
    const varna = VARNA[br] >= VARNA[gr] ? 1 : 0;
    items.push({ key: 'varna', max: 1, pts: varna, detail: { girl: VARNA[gr], boy: VARNA[br] } });
    const vg = vashyaGroup(gr, gm.deg), vb = vashyaGroup(br, bm.deg);
    items.push({ key: 'vashya', max: 2, pts: VASHYA_PTS[vb][vg], detail: { girl: vg, boy: vb } });
    const tara = n => { const r = n % 9; return [3, 5, 7].includes(r) ? 0 : 1.5; };
    const n1 = ((bs - gs + 27) % 27) + 1, n2 = ((gs - bs + 27) % 27) + 1;
    items.push({ key: 'tara', max: 3, pts: tara(n1) + tara(n2), detail: { a: n1, b: n2 } });
    items.push({ key: 'yoni', max: 4, pts: YONI_PTS[YONI[bs][0]][YONI[gs][0]], detail: { girl: YONI[gs][0], boy: YONI[bs][0] } });
    const gl = RASI_LORD[gr], bl = RASI_LORD[br];
    let maitri;
    if (gl === bl) maitri = 5;
    else {
      const a = rel(gl, bl), b = rel(bl, gl), k = [a, b].sort().join('-');
      maitri = { 'friend-friend': 5, 'friend-neutral': 4, 'neutral-neutral': 3, 'enemy-friend': 1, 'enemy-neutral': 0.5, 'enemy-enemy': 0 }[k];
    }
    items.push({ key: 'maitri', max: 5, pts: maitri, detail: { girl: gl, boy: bl } });
    items.push({ key: 'gana', max: 6, pts: GANA_PTS[GANA[bs]][GANA[gs]], detail: { girl: GANA[gs], boy: GANA[bs] } });
    const r = ((br - gr + 12) % 12) + 1;
    const bhakootBad = [2, 12, 5, 9, 6, 8].includes(r);
    const bhakootCancel = bhakootBad && (gl === bl || (rel(gl, bl) === 'friend' && rel(bl, gl) === 'friend'));
    items.push({ key: 'bhakoot', max: 7, pts: bhakootBad ? 0 : 7, detail: { count: r }, dosha: bhakootBad, cancelled: bhakootCancel });
    const nadiSame = NADI[gs] === NADI[bs];
    const nadiCancel = nadiSame && ((gr === br && gs !== bs) || (gs === bs && gr !== br) || (gs === bs && girl.pada !== boy.pada));
    items.push({ key: 'nadi', max: 8, pts: nadiSame ? 0 : 8, detail: { girl: NADI[gs], boy: NADI[bs] }, dosha: nadiSame, cancelled: nadiCancel });
    const score = items.reduce((s, x) => s + x.pts, 0);
    const nadiDosha = nadiSame && !nadiCancel;
    let verdict;
    if (score < 18) verdict = 'notRecommended';
    else if (nadiDosha) verdict = 'average';
    else if (score >= 33) verdict = 'excellent';
    else if (score >= 25) verdict = 'good';
    else verdict = 'average';
    return { items, score, max: 36, verdict, nadiDosha, bhakootDosha: bhakootBad && !bhakootCancel };
  }

  // ---------- Papasamyam (Kerala) ----------
  // Sun, Mars, Saturn, Rahu in houses 1, 2, 4, 7, 8, 12 counted from Lagna, Moon and Venus; one point each.
  function papaPoints(chart) {
    const P = Object.fromEntries(chart.planets.map(p => [p.name, p]));
    const refs = [['lagna', chart.lagna.sign], ['moon', P.Moon.sign], ['venus', P.Venus.sign]];
    const bad = [1, 2, 4, 7, 8, 12];
    let total = 0; const by = {};
    for (const [ref, s0] of refs) {
      by[ref] = 0;
      for (const pl of ['Sun', 'Mars', 'Saturn', 'Rahu']) if (bad.includes(((P[pl].sign - s0 + 12) % 12) + 1)) { by[ref]++; total++; }
    }
    return { total, by };
  }
  function papasamyam(girl, boy) {
    const g = papaPoints(girl), b = papaPoints(boy);
    return { girl: g, boy: b, ok: g.total <= b.total };
  }

  function doshaCompat(girlChart, boyChart) {
    const g = girlChart.doshas.chevvai.effective, b = boyChart.doshas.chevvai.effective;
    const gr = girlChart.doshas.rahuKetu.present, br = boyChart.doshas.rahuKetu.present;
    return { chevvai: { girl: g, boy: b, balanced: g === b }, rahuKetu: { girl: gr, boy: br, balanced: gr === br } };
  }

  const api = { ashtakoota, papasamyam, lunarCalendar, malayalamCalendar, NADI, VARNA, dailyPanchang, computeChart, currentDasa, transits, saturnPhase, porutham, doshaCompat, localToUtc, tzOffsetMinutes, ayanamsa, RASI_LORD, DASA_YEARS, GANA, YONI, RAJJU, PLANETS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Jothidam = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// Generated by src/i18n_src.py — edit that file, not this one.
const I_EXTRA = {
"en": {
"tagline": "Horoscope, matching & panchangam in your language",
"heroTitle": "Your horoscope, the traditional way",
"heroSub": "Accurate jathagam / kundli, marriage matching and daily panchangam — free, in Tamil, Malayalam, Telugu, Kannada, Hindi and English.",
"horoSub": "Enter birth details. Uses Lahiri ayanamsa; the chart style and calendar follow your tradition.",
"matchTitle": "Marriage matching",
"matchSub": "Enter both birth details. See the 10 Porutham check and the 36-guna (Ashtakoota) score; your tradition decides which is shown first.",
"weekdayNote": "Calendar date, weekday and panchangam follow the sunrise-to-sunrise day at the birth place.",
"beforeSunriseNote": "Born before sunrise, so the traditional day is the previous calendar day.",
"waSiteMsg": "Free horoscope, marriage matching and daily panchangam — in Tamil, Malayalam, Telugu, Kannada, Hindi and English. Try Suba Jathagam:",
"waHoro": "My horoscope on Suba Jathagam — {name}Rasi: {rasi}, Nakshatra: {star}, Lagna: {lagna}. See yours free:",
"waMatch": "Marriage match on Suba Jathagam: {score} — {verdict}. Check your match free:",
"chevvai": "Mars dosha (Chevvai / Kuja / Manglik)",
"chevBoth": "Mars dosha",
"chevNone": "Mars is not in houses {houses} from Lagna or Moon.",
"jathagamBtn": "Traditional horoscope",
"jathagamHint": "A traditional printable horoscope in your culture’s style — print it or save as PDF.",
"matchPrintHint": "Traditional matching report — print it or save as PDF.",
"sheetMatchTitle": "Marriage Matching",
"langName": "English",
"langLabel": "Language",
"tradLabel": "Tradition",
"tr_ta": "Tamil",
"tr_ml": "Kerala",
"tr_te": "Telugu",
"tr_kn": "Kannada",
"tr_hi": "North Indian",
"chartStyle": "Chart style",
"southStyle": "South Indian",
"northStyle": "North Indian",
"cal_ta": "Tamil date",
"cal_ml": "Malayalam date",
"cal_te": "Telugu calendar",
"cal_kn": "Kannada calendar",
"cal_hi": "Hindu calendar",
"lunarMonths": [
"Chaitra",
"Vaishakha",
"Jyeshtha",
"Ashadha",
"Shravana",
"Bhadrapada",
"Ashvina",
"Kartika",
"Margashira",
"Pausha",
"Magha",
"Phalguna"
],
"malMonths": [
"Medam",
"Edavam",
"Mithunam",
"Karkidakam",
"Chingam",
"Kanni",
"Thulam",
"Vrischikam",
"Dhanu",
"Makaram",
"Kumbham",
"Meenam"
],
"adhika": "Adhika",
"samvFmt": "{name} samvatsara",
"shakaFmt": "Shaka {n}",
"vikramFmt": "Vikram Samvat {n}",
"kollamFmt": "Kollavarsham {n}",
"pakShort": [
"Shukla",
"Krishna"
],
"poruthamTab": "10 Porutham",
"gunaTab": "36 Guna (Ashtakoota)",
"k_varna": "Varna",
"k_vashya": "Vashya",
"k_tara": "Tara",
"k_yoni": "Yoni",
"k_maitri": "Graha Maitri",
"k_gana": "Gana",
"k_bhakoot": "Bhakoot",
"k_nadi": "Nadi",
"mk_varna": "Spiritual and work compatibility",
"mk_vashya": "Mutual attraction and influence",
"mk_tara": "Health and fortune",
"mk_yoni": "Physical and intimate compatibility",
"mk_maitri": "Mental compatibility and friendship",
"mk_gana": "Temperament",
"mk_bhakoot": "Family welfare, prosperity and love",
"mk_nadi": "Health and progeny (most important)",
"points": "Points",
"gunaOutOf": "out of 36",
"gunaScore": "Guna score",
"gvd_excellent": "Very high agreement across all eight kootas.",
"gvd_good": "A good match by the 36-guna method.",
"gvd_average": "Acceptable (18 or more), but study the full charts before deciding.",
"gvd_notRecommended": "Below 18 gunas; tradition does not recommend this match without a detailed chart study.",
"nadiDosha": "Nadi dosha",
"nadiDoshaNote": "Both have the same Nadi; tradition treats this as a serious concern.",
"bhakootDosha": "Bhakoot dosha",
"doshaCancelledGen": "present, but cancelled by a traditional exception",
"varnaN": [
"",
"Shudra",
"Vaishya",
"Kshatriya",
"Brahmin"
],
"vashyaN": [
"Chatushpada",
"Manava",
"Jalachara",
"Vanachara",
"Keeta"
],
"nadiN": [
"Aadi",
"Madhya",
"Antya"
],
"gunaRules": "Ashtakoota (Guna Milan): 8 kootas, 36 points. 18 or more is acceptable; Nadi and Bhakoot doshas are checked separately. Families and astrologers differ on some points.",
"papaTitle": "Papasamyam (Kerala)",
"papaPts": "{n} papa points",
"papaOk": "Balanced — the girl’s papa points do not exceed the boy’s.",
"papaBad": "Not balanced — the girl has more papa points than the boy.",
"papaRule": "Sun, Mars, Saturn and Rahu in houses 1, 2, 4, 7, 8 or 12 from Lagna, Moon and Venus; one point each.",
"settingsT": "Settings",
"tradHint": "Your tradition sets the calendar, chart style, Mars dosha rule, matching method and the print design.",
"shakaShort": "Shaka",
"aiAbout": "AI reading (optional)",
"trySample": "Try a sample",
"recentT": "Recent",
"clearT": "Clear",
"aiReport": "Report this reading",
"aiNote2": "Written by AI (Google Gemini). If anything is wrong or offensive:",
"lNaks": "27 Nakshatras",
"shareImg": "Chart image",
"imgReady": "Image saved — share it on WhatsApp",
"famT": "Family",
"famSave": "Save to family",
"famSaved": "Saved on this phone only",
"famDel": "Remove {name} from family?",
"famName": "Enter a name first",
"lCal": "Festival calendar",
"lBaby": "Baby names",
"lRasi": "12 Rasis",
"lPanchCity": "Panchangam by city",
"lHow": "How we calculate",
"lTemples": "Temple guide",
"lPari": "Parigaram",
"pariLink": "Traditional parigaram for this",
"pariDasa": "Parigaram during {p} dasa",
"exH": "Explore Suba Jathagam",
"exShort": "Explore",
"exTemples": "Navagraha temples, Thanjavur, Rameswaram and more — timings, history, how to reach",
"exPari": "Traditional remedies for the nine grahas and every dosha",
"exPanch": "Today's tithi, star and Rahu kalam",
"exCal": "Ekadashi, Pradosham, Amavasai and festivals",
"exNaks": "Nature, matching stars and porutham",
"exRasi": "Lords, nakshatras and this month's transits",
"exBaby": "Starting letters for every star and pada",
"exHow": "Method and accuracy",
"tabHome": "Home",
"navMatch": "Match",
"navCal": "Calendar",
"navTemples": "Temples",
"navFest": "Festivals",
"navNaks": "Nakshatras",
"navRasi": "Rasis",
"navBaby": "Baby names",
"qHoro": "Make a jathagam",
"qHoroS": "Birth chart, dasa, doshas and the traditional print",
"qMatch": "Marriage porutham",
"qMatchS": "10 porutham and 36 guna matching",
"qPanch": "Today's panchangam",
"qPanchS": "Rahu kalam, tithi and star for any town",
"upcH": "Coming sacred days",
"upcMore": "Full calendar →",
"upcToday": "Today",
"upcTom": "Tomorrow",
"upcIn": "in {n} days",
"panchToday": "Today's panchangam",
"navVastu": "Vastu",
"step1": "Step 2 of 7",
"step3": "Step 3 of 7",
"step4": "Step 4 of 7",
"nextHoroS": "Rasi, Navamsa and dasa from the birth time",
"moonrise": "Moonrise",
"moonset": "Moonset",
"sunRS": "Sunrise · Sunset",
"moonRS": "Moonrise · Moonset",
"noMoonEv": "none today",
"weatherL": "Weather for {p} ↗",
"lookT": "Appearance",
"modeL": "Mode",
"palL": "App colour",
"soolam": "Soolam (direction to avoid)",
"dirs4": [
"East",
"South",
"West",
"North"
],
"soolamPari": [
"",
"",
"",
""
],
"nextL": "Next",
"nextCalS": "Tamil months, tithis, Pournami and Amavasai",
"nextMatchS": "Check the 10 porutham for a couple",
"nextPariS": "Remedies for the grahas and doshas",
"bnPanch": "Panchangam",
"bnCal": "Calendar",
"bnHoro": "Horoscope",
"bnPari": "Parigaram",
"bnTemples": "Temples",
"todT": "Today's temple",
"todS": "{day} is the day of {graha}. Its Navagraha temple:"
},
"ta": {
"tagline": "உங்கள் மொழியில் ஜாதகம், பொருத்தம், பஞ்சாங்கம்",
"heroSub": "துல்லியமான ஜாதகம், திருமணப் பொருத்தம், தினசரி பஞ்சாங்கம் — இலவசம், தமிழ் உட்பட 6 மொழிகளில்.",
"horoSub": "பிறப்பு விவரங்களை உள்ளிடவும். லஹிரி அயனாம்சம்; கட்ட முறையும் பஞ்சாங்கமும் உங்கள் மரபுப்படி.",
"matchTitle": "திருமணப் பொருத்தம்",
"matchSub": "இருவரின் பிறப்பு விவரங்களையும் உள்ளிடவும். 10 பொருத்தமும் 36 குண (அஷ்டகூட) மதிப்பெண்ணும் பார்க்கலாம்.",
"waSiteMsg": "இலவச ஜாதகம், திருமணப் பொருத்தம், தினசரி பஞ்சாங்கம் — தமிழ், மலையாளம், தெலுங்கு, கன்னடம், இந்தி, ஆங்கிலத்தில். சுப ஜாதகம்:",
"waMatch": "சுப ஜாதகம் திருமணப் பொருத்தம்: {score} — {verdict}. உங்கள் பொருத்தத்தையும் இலவசமாகப் பாருங்கள்:",
"chevNone": "லக்னம் அல்லது சந்திரனிலிருந்து {houses} வீடுகளில் செவ்வாய் இல்லை.",
"jathagamHint": "உங்கள் மரபு பாணியில் பாரம்பரிய ஜாதகம் — அச்சிடலாம் அல்லது PDF-ஆக சேமிக்கலாம்.",
"langName": "தமிழ்",
"langLabel": "மொழி",
"tradLabel": "மரபு",
"tr_ta": "தமிழ்",
"tr_ml": "கேரளம்",
"tr_te": "தெலுங்கு",
"tr_kn": "கன்னடம்",
"tr_hi": "வட இந்திய",
"chartStyle": "கட்ட முறை",
"southStyle": "தென்னிந்திய",
"northStyle": "வட இந்திய",
"cal_ta": "தமிழ் தேதி",
"cal_ml": "மலையாளத் தேதி",
"cal_te": "தெலுங்கு பஞ்சாங்கம்",
"cal_kn": "கன்னட பஞ்சாங்கம்",
"cal_hi": "இந்து பஞ்சாங்கம்",
"lunarMonths": [
"சைத்ரம்",
"வைசாகம்",
"ஜ்யேஷ்டம்",
"ஆஷாடம்",
"ஷ்ராவணம்",
"பாத்ரபதம்",
"ஆஸ்வயுஜம்",
"கார்த்திகம்",
"மார்கசீர்ஷம்",
"புஷ்யம்",
"மாகம்",
"பால்குனம்"
],
"malMonths": [
"மேடம்",
"இடவம்",
"மிதுனம்",
"கர்க்கடகம்",
"சிங்கம்",
"கன்னி",
"துலாம்",
"விருச்சிகம்",
"தனு",
"மகரம்",
"கும்பம்",
"மீனம்"
],
"adhika": "அதிக",
"samvFmt": "{name} வருடம்",
"shakaFmt": "சக {n}",
"vikramFmt": "விக்ரம சம்வத் {n}",
"kollamFmt": "கொல்லம் ஆண்டு {n}",
"pakShort": [
"வளர்பிறை",
"தேய்பிறை"
],
"poruthamTab": "10 பொருத்தம்",
"gunaTab": "36 குணம் (அஷ்டகூடம்)",
"k_varna": "வர்ணம்",
"k_vashya": "வசியம்",
"k_tara": "தாரை",
"k_yoni": "யோனி",
"k_maitri": "கிரக மைத்ரி",
"k_gana": "கணம்",
"k_bhakoot": "பகூடம் (ராசி)",
"k_nadi": "நாடி",
"mk_varna": "ஆன்மீக, தொழில் ஒற்றுமை",
"mk_vashya": "பரஸ்பர ஈர்ப்பு",
"mk_tara": "ஆரோக்கியம், அதிர்ஷ்டம்",
"mk_yoni": "உடல் ஒற்றுமை",
"mk_maitri": "மன ஒற்றுமை, நட்பு",
"mk_gana": "குணம்",
"mk_bhakoot": "குடும்ப நலம், செல்வம், அன்பு",
"mk_nadi": "ஆரோக்கியம், சந்ததி (மிக முக்கியம்)",
"points": "குணங்கள்",
"gunaOutOf": "36-க்கு",
"gunaScore": "குண பொருத்தம்",
"gvd_excellent": "எட்டு கூடங்களிலும் மிகச் சிறந்த ஒற்றுமை.",
"gvd_good": "36 குண முறைப்படி நல்ல பொருத்தம்.",
"gvd_average": "ஏற்கத்தக்கது (18 அல்லது அதற்கு மேல்), ஆனால் முடிவுக்கு முன் முழு ஜாதகத்தையும் பார்க்கவும்.",
"gvd_notRecommended": "18-க்குக் குறைவான குணங்கள்; விரிவான ஜாதக ஆய்வின்றி மரபு இதைப் பரிந்துரைக்காது.",
"nadiDosha": "நாடி தோஷம்",
"nadiDoshaNote": "இருவருக்கும் ஒரே நாடி; மரபில் இது கடுமையான தோஷம்.",
"bhakootDosha": "பகூட தோஷம்",
"doshaCancelledGen": "உள்ளது, ஆனால் மரபு விதிவிலக்கால் நிவர்த்தி",
"varnaN": [
"",
"சூத்திர",
"வைசிய",
"க்ஷத்திரிய",
"பிராமண"
],
"vashyaN": [
"சதுஷ்பாதம்",
"மனிதம்",
"ஜலசரம்",
"வனசரம்",
"கீடம்"
],
"nadiN": [
"ஆதி",
"மத்ய",
"அந்த்ய"
],
"gunaRules": "அஷ்டகூடம் (குண பொருத்தம்): 8 கூடங்கள், 36 குணங்கள். 18 அல்லது அதற்கு மேல் ஏற்கத்தக்கது; நாடி, பகூட தோஷங்கள் தனியாகப் பார்க்கப்படுகின்றன. சில விதிகளில் மரபுகளிடையே வேறுபாடு உண்டு.",
"papaTitle": "பாப சாம்யம் (கேரளம்)",
"papaPts": "{n} பாப புள்ளிகள்",
"papaOk": "சமம் — பெண்ணின் பாப புள்ளிகள் ஆணை விட அதிகமில்லை.",
"papaBad": "சமமில்லை — பெண்ணுக்கு ஆணை விட அதிக பாப புள்ளிகள்.",
"papaRule": "லக்னம், சந்திரன், சுக்கிரனிலிருந்து 1, 2, 4, 7, 8, 12-ல் சூரியன், செவ்வாய், சனி, ராகு; ஒவ்வொன்றுக்கும் ஒரு புள்ளி.",
"settingsT": "அமைப்புகள்",
"tradHint": "உங்கள் மரபுப்படி நாள்காட்டி, கட்ட முறை, செவ்வாய் தோஷ விதி, பொருத்த முறை, அச்சு வடிவம் அமையும்.",
"shakaShort": "சக",
"aiAbout": "AI பலன் (விருப்பம்)",
"fromLagna": "லக்னத்திலிருந்து",
"fromMoon": "சந்திரனிலிருந்து",
"chevDet": "{ref} {h}-ஆம் வீட்டில் செவ்வாய்.",
"trySample": "மாதிரி பாருங்கள்",
"recentT": "சமீபத்தியவை",
"clearT": "அழி",
"aiReport": "இந்தப் பலனைப் புகாரளி",
"aiNote2": "AI (Google Gemini) எழுதியது. ஏதேனும் தவறோ, புண்படுத்துவதோ இருந்தால்:",
"lNaks": "27 நட்சத்திரங்கள்",
"shareImg": "கட்டம் படம்",
"imgReady": "படம் சேமிக்கப்பட்டது — WhatsApp-இல் பகிருங்கள்",
"famT": "குடும்பம்",
"famSave": "குடும்பத்தில் சேமி",
"famSaved": "இந்த போனில் மட்டும் சேமிக்கப்பட்டது",
"famDel": "{name} — குடும்பத்திலிருந்து நீக்கவா?",
"famName": "முதலில் பெயரை உள்ளிடுங்கள்",
"lCal": "பண்டிகை நாட்காட்டி",
"lBaby": "குழந்தை பெயர் எழுத்து",
"lRasi": "12 ராசிகள்",
"lPanchCity": "ஊர்வாரி பஞ்சாங்கம்",
"lHow": "கணிப்பு முறை",
"lTemples": "கோயில் வழிகாட்டி",
"lPari": "பரிகாரம்",
"pariLink": "இதற்கான மரபுப் பரிகாரங்கள்",
"pariDasa": "{p} தசைக்கான பரிகாரம்",
"exH": "சுப ஜாதகத்தில் மேலும்",
"exShort": "மேலும்",
"exTemples": "நவக்கிரகக் கோயில்கள், தஞ்சை, ராமேஸ்வரம் மற்றும் பல — நேரம், வரலாறு, செல்லும் வழி",
"exPari": "ஒன்பது கிரகங்களுக்கும் எல்லா தோஷங்களுக்கும் மரபுப் பரிகாரங்கள்",
"exPanch": "இன்றைய திதி, நட்சத்திரம், ராகு காலம்",
"exCal": "ஏகாதசி, பிரதோஷம், அமாவாசை, பண்டிகைகள்",
"exNaks": "குணம், பொருந்தும் நட்சத்திரங்கள், பொருத்தம்",
"exRasi": "அதிபதி, நட்சத்திரங்கள், இந்த மாத கோசாரம்",
"exBaby": "ஒவ்வொரு நட்சத்திர பாதத்துக்கும் பெயர் எழுத்து",
"exHow": "முறையும் துல்லியமும்",
"tabHome": "முகப்பு",
"navMatch": "பொருத்தம்",
"navCal": "நாட்காட்டி",
"navTemples": "கோயில்கள்",
"navFest": "பண்டிகைகள்",
"navNaks": "நட்சத்திரங்கள்",
"navRasi": "ராசிகள்",
"navBaby": "குழந்தை பெயர்",
"qHoro": "ஜாதகம் கணிக்க",
"qHoroS": "ராசி கட்டம், தசை, தோஷம், பாரம்பரிய அச்சு",
"qMatch": "திருமணப் பொருத்தம்",
"qMatchS": "10 பொருத்தம், 36 குணப் பொருத்தம்",
"qPanch": "இன்றைய பஞ்சாங்கம்",
"qPanchS": "எந்த ஊருக்கும் ராகு காலம், திதி, நட்சத்திரம்",
"upcH": "வரவிருக்கும் புனித நாட்கள்",
"upcMore": "முழு நாட்காட்டி →",
"upcToday": "இன்று",
"upcTom": "நாளை",
"upcIn": "{n} நாளில்",
"panchToday": "இன்றைய பஞ்சாங்கம்",
"navVastu": "வாஸ்து",
"step1": "படி 2 / 7",
"step3": "படி 3 / 7",
"step4": "படி 4 / 7",
"nextHoroS": "பிறந்த நேரத்திலிருந்து ராசி, நவாம்சம், தசை புக்தி",
"moonrise": "சந்திர உதயம்",
"moonset": "சந்திர மறைவு",
"sunRS": "சூரிய உதயம் · மறைவு",
"moonRS": "சந்திர உதயம் · மறைவு",
"noMoonEv": "இன்று இல்லை",
"weatherL": "{p} வானிலை ↗",
"lookT": "தோற்றம்",
"modeL": "பகல் / இரவு",
"palL": "செயலி நிறம்",
"soolam": "சூலம் (தவிர்க்க வேண்டிய திசை)",
"dirs4": [
"கிழக்கு",
"தெற்கு",
"மேற்கு",
"வடக்கு"
],
"soolamPari": [
"பரிகாரம்: தயிர்",
"பரிகாரம்: தைலம்",
"பரிகாரம்: வெல்லம்",
"பரிகாரம்: பால்"
],
"nextL": "அடுத்து",
"nextCalS": "தமிழ் மாதம், திதி, பௌர்ணமி, அமாவாசை, பண்டிகைகள்",
"nextMatchS": "மணமக்களுக்கு 10 பொருத்தம் பாருங்கள்",
"nextPariS": "நவகிரகங்களுக்கும் தோஷங்களுக்கும் பரிகாரம்",
"bnPanch": "பஞ்சாங்கம்",
"bnCal": "நாட்காட்டி",
"bnHoro": "ஜாதகம்",
"bnPari": "பரிகாரம்",
"bnTemples": "கோயில்கள்",
"todT": "இன்றைய கோயில்",
"todS": "{day} — {graha} பகவானுக்கு உகந்த நாள். அதன் நவக்கிரகக் கோயில்:"
},
"hi": {
"appName": "शुभ जातक",
"tagline": "आपकी भाषा में कुंडली, मिलान और पंचांग",
"tabHoro": "कुंडली",
"tabMatch": "कुंडली मिलान",
"tabPanch": "पंचांग",
"horoTitle": "जन्म कुंडली",
"horoSub": "जन्म विवरण भरें। लाहिड़ी अयनांश; चार्ट शैली और पंचांग आपकी परंपरा के अनुसार।",
"matchTitle": "विवाह मिलान",
"matchSub": "वर और कन्या दोनों का जन्म विवरण भरें। 36 गुण (अष्टकूट) और 10 पोरुथम — दोनों देख सकते हैं।",
"makeChart": "कुंडली बनाएँ",
"doMatch": "मिलान देखें",
"name": "नाम",
"gender": "लिंग",
"male": "पुरुष",
"female": "स्त्री",
"dob": "जन्म तिथि",
"tob": "जन्म समय",
"pob": "जन्म स्थान",
"placeHint": "शहर या कस्बे का नाम लिखें और सूची से चुनें",
"advanced": "अक्षांश, देशांतर और समय क्षेत्र",
"lat": "अक्षांश",
"lon": "देशांतर",
"tz": "UTC अंतर (जैसे +05:30)",
"boy": "वर (लड़का)",
"girl": "कन्या (लड़की)",
"searching": "खोज रहे हैं…",
"noPlace": "स्थान नहीं मिला — नीचे अक्षांश/देशांतर भरें।",
"pickPlace": "कृपया सूची से स्थान चुनें या अक्षांश/देशांतर भरें।",
"fillAll": "कृपया तिथि, समय और स्थान भरें।",
"footer": "गणना: लाहिड़ी अयनांश, मध्यम राहु/केतु, राशि-भाव पद्धति, विंशोत्तरी दशा। ज्योतिष एक पारंपरिक मान्यता है; चिकित्सा, कानूनी या वित्तीय निर्णयों के लिए केवल इस पर निर्भर न रहें।",
"aiSettings": "AI फलादेश सेटिंग्स",
"aiSettingsSub": "फलादेश Google Gemini आपकी अपनी API key से लिखता है। Key आपके ब्राउज़र से सीधे केवल Google को जाती है।",
"apiKey": "Gemini API key",
"getKey": "Google AI Studio से मुफ़्त key लें ↗",
"model": "मॉडल",
"remember": "इस ब्राउज़र में key याद रखें",
"save": "सहेजें",
"cancel": "रद्द करें",
"clearKey": "Key हटाएँ",
"summary": "मुख्य विवरण",
"lagna": "लग्न",
"rasi": "राशि (चंद्र राशि)",
"star": "नक्षत्र",
"tamilMonth": "तमिल मास",
"tithi": "तिथि",
"yoga": "योग",
"karana": "करण",
"weekday": "वार",
"ayan": "अयनांश",
"rasiChart": "लग्न कुंडली",
"navChart": "नवांश कुंडली",
"planets": "ग्रह स्थिति",
"planet": "ग्रह",
"sign": "राशि",
"degree": "अंश",
"house": "भाव",
"starPada": "नक्षत्र · चरण",
"navamsa": "नवांश",
"status": "स्थिति",
"exalted": "उच्च",
"debilitated": "नीच",
"own": "स्वराशि",
"retro": "वक्री",
"combust": "अस्त",
"dasa": "विंशोत्तरी दशा",
"dasaBal": "जन्म के समय शेष दशा",
"mahadasa": "महादशा",
"from": "आरंभ",
"to": "समाप्ति",
"current": "वर्तमान",
"bhuktis": "वर्तमान महादशा की अंतर्दशाएँ",
"bhukti": "अंतर्दशा",
"doshas": "दोष जाँच",
"chevvai": "मांगलिक दोष (मंगल दोष)",
"rahuKetu": "राहु–केतु (नाग) दोष",
"kalaSarpa": "काल सर्प योग",
"present": "है",
"absent": "नहीं है",
"cancelled": "है, पर निरस्त",
"chevDet": "{ref} {h}वें भाव में मंगल।",
"chevNone": "लग्न या चंद्र से {houses} भाव में मंगल नहीं है।",
"chevCancel": " मंगल की राशि-स्थिति से यह दोष निरस्त होता है।",
"fromLagna": "लग्न से",
"fromMoon": "चंद्र से",
"rkDet": "राहु {r}वें भाव में, केतु {k}वें भाव में।",
"rkRule": "लग्न से 1, 2, 7 या 8वें भाव में राहु या केतु हो तो गिना जाता है।",
"ksDet": "सातों ग्रह राहु–केतु अक्ष के एक ही ओर हैं।",
"ksNone": "ग्रह राहु–केतु अक्ष के दोनों ओर फैले हैं।",
"aiTitle": "ज्योतिषी का फलादेश",
"aiBtn": "मेरा फलादेश लिखें",
"aiMatchBtn": "मिलान विश्लेषण लिखें",
"aiNeedKey": "लिखित फलादेश के लिए सेटिंग्स (गियर आइकन) में Gemini API key जोड़ें।",
"aiWorking": "लिख रहे हैं…",
"aiRetry": "फिर कोशिश करें",
"print": "प्रिंट / PDF सहेजें",
"years": "वर्ष",
"yrs": "व",
"mos": "मा",
"matchScore": "पोरुथम अंक",
"outOf": "10 में से",
"poruthams": "10 पोरुथम",
"porutham": "पोरुथम",
"result": "परिणाम",
"meaning": "क्या दर्शाता है",
"good": "मिलान है",
"medium": "मध्यम",
"bad": "मिलान नहीं",
"v_excellent": "उत्तम मिलान",
"v_good": "अच्छा मिलान",
"v_average": "सामान्य मिलान",
"v_weak": "कमज़ोर मिलान",
"v_notRecommended": "परंपरा के अनुसार अनुशंसित नहीं",
"vd_excellent": "रज्जु और वेधै सहित अधिकांश पोरुथम मिलते हैं।",
"vd_good": "स्वीकार्य मिलान; रज्जु और वेधै ठीक हैं।",
"vd_average": "कई पोरुथम कमज़ोर हैं; निर्णय से पहले पूरी कुंडली देखें।",
"vd_weak": "बहुत कम पोरुथम मिलते हैं।",
"vd_notRecommended": "रज्जु या वेधै नहीं मिलता। कुल अंक कितने भी हों, दक्षिण भारतीय परंपरा इसे गंभीर दोष मानती है।",
"doshaCompat": "दोष साम्य",
"balanced": "संतुलित",
"unbalanced": "असंतुलित",
"chevBoth": "मांगलिक दोष",
"rkBoth": "राहु–केतु दोष",
"yes": "हाँ",
"no": "नहीं",
"compatNote": "परंपरा के अनुसार दोनों में एक जैसा दोष होना, या दोनों में न होना, अच्छा माना जाता है।",
"bothCharts": "दोनों कुंडलियाँ",
"p_dinam": "दिनम्",
"p_ganam": "गणम्",
"p_mahendram": "महेंद्रम्",
"p_streeDeergham": "स्त्री दीर्घम्",
"p_yoni": "योनि",
"p_rasi": "राशि",
"p_rasiAdhipathi": "राशि अधिपति",
"p_vasyam": "वश्यम्",
"p_rajju": "रज्जु",
"p_vedhai": "वेधै",
"m_dinam": "दैनिक स्वास्थ्य और सामंजस्य",
"m_ganam": "स्वभाव (देव / मनुष्य / राक्षस)",
"m_mahendram": "संतान और समृद्धि",
"m_streeDeergham": "पत्नी का सुख और समृद्धि",
"m_yoni": "शारीरिक अनुकूलता",
"m_rasi": "पारिवारिक सामंजस्य और वंश",
"m_rasiAdhipathi": "राशि स्वामियों की मित्रता",
"m_vasyam": "परस्पर आकर्षण और स्नेह",
"m_rajju": "दांपत्य की दीर्घायु (सबसे महत्वपूर्ण)",
"m_vedhai": "बाधाओं से मुक्ति",
"critical": "महत्वपूर्ण",
"countLbl": "गणना {n}",
"gana": [
"देव",
"मनुष्य",
"राक्षस"
],
"rajjuN": [
"शिरो (सिर)",
"कंठ (गला)",
"उदर (नाभि)",
"कटि (कमर)",
"पाद (पैर)"
],
"yoniN": [
"अश्व",
"गज",
"मेष (बकरा)",
"सर्प",
"श्वान",
"मार्जार",
"मूषक",
"गौ",
"महिष",
"व्याघ्र",
"मृग",
"वानर",
"नकुल",
"सिंह"
],
"rasis": [
"मेष",
"वृषभ",
"मिथुन",
"कर्क",
"सिंह",
"कन्या",
"तुला",
"वृश्चिक",
"धनु",
"मकर",
"कुंभ",
"मीन"
],
"naks": [
"अश्विनी",
"भरणी",
"कृत्तिका",
"रोहिणी",
"मृगशिरा",
"आर्द्रा",
"पुनर्वसु",
"पुष्य",
"आश्लेषा",
"मघा",
"पूर्वा फाल्गुनी",
"उत्तरा फाल्गुनी",
"हस्त",
"चित्रा",
"स्वाती",
"विशाखा",
"अनुराधा",
"ज्येष्ठा",
"मूल",
"पूर्वाषाढ़ा",
"उत्तराषाढ़ा",
"श्रवण",
"धनिष्ठा",
"शतभिषा",
"पूर्वा भाद्रपद",
"उत्तरा भाद्रपद",
"रेवती"
],
"pl": {
"Sun": "सूर्य",
"Moon": "चंद्र",
"Mars": "मंगल",
"Mercury": "बुध",
"Jupiter": "गुरु",
"Venus": "शुक्र",
"Saturn": "शनि",
"Rahu": "राहु",
"Ketu": "केतु"
},
"ab": {
"Sun": "सू",
"Moon": "चं",
"Mars": "मं",
"Mercury": "बु",
"Jupiter": "गु",
"Venus": "शु",
"Saturn": "श",
"Rahu": "रा",
"Ketu": "के",
"Asc": "ल"
},
"rAb": "व",
"tithis": [
"प्रतिपदा",
"द्वितीया",
"तृतीया",
"चतुर्थी",
"पंचमी",
"षष्ठी",
"सप्तमी",
"अष्टमी",
"नवमी",
"दशमी",
"एकादशी",
"द्वादशी",
"त्रयोदशी",
"चतुर्दशी"
],
"pournami": "पूर्णिमा",
"amavasai": "अमावस्या",
"shukla": "शुक्ल पक्ष",
"krishna": "कृष्ण पक्ष",
"days": [
"रविवार",
"सोमवार",
"मंगलवार",
"बुधवार",
"गुरुवार",
"शुक्रवार",
"शनिवार"
],
"center": "राशि",
"centerNav": "नवांश",
"weekdayNote": "पंचांग तिथि, वार और विवरण जन्म स्थान के सूर्योदय से सूर्योदय तक के दिन के अनुसार हैं।",
"appPitch": "Android ऐप — विज्ञापन नहीं, बिना इंटरनेट चले, पारंपरिक कुंडली प्रिंट करें।",
"getApp": "ऐप लें · ₹10",
"printInApp": "ऐप में प्रिंट / PDF · ₹10",
"previewWm": "नमूना · शुभ जातक ऐप",
"heroTitle": "आपकी कुंडली, पारंपरिक रूप में",
"heroSub": "सटीक जन्म कुंडली, विवाह मिलान और दैनिक पंचांग — मुफ़्त, हिंदी सहित 6 भाषाओं में।",
"todayLbl": "आज",
"seeFull": "पूरा पंचांग ›",
"panchTitle": "दैनिक पंचांग",
"panchSub": "आपके शहर के लिए तिथि, नक्षत्र, योग, करण और दिन का शुभ-अशुभ समय।",
"panchPlace": "शहर",
"panchDate": "तारीख",
"today": "आज",
"till": "तक",
"then": "फिर",
"rahuKalam": "राहु काल",
"yamagandam": "यमगंड",
"kuligai": "गुलिक काल",
"abhijit": "अभिजित मुहूर्त",
"avoid": "शुभ कार्य टालें",
"goodTime": "शुभ समय",
"nextDay": "अगले दिन",
"moonSignToday": "चंद्र",
"sunSignToday": "सूर्य",
"printPdf": "प्रिंट / PDF",
"jathagamHint": "आपकी परंपरा की शैली में पारंपरिक जन्म कुंडली — प्रिंट करें या PDF सहेजें।",
"matchPrintHint": "पारंपरिक मिलान रिपोर्ट — प्रिंट करें या PDF सहेजें।",
"popular": "प्रमुख शहर",
"fromMap": "और स्थान",
"placeSel": "चुना गया",
"placeAuto": "उपयोग में",
"typeMore": "और शहर देखने के लिए लिखते रहें",
"noMatch": "स्थान नहीं मिला। दूसरी वर्तनी आज़माएँ, या नीचे अक्षांश-देशांतर भरें।",
"fbTitle": "अपनी राय बताएँ",
"fbSub": "गलत परिणाम, छूटा हुआ शहर या कोई सुझाव? आपका संदेश सीधे निर्माता तक पहुँचेगा।",
"fbRate": "शुभ जातक कितना उपयोगी लगा?",
"fbType": "विषय",
"fbMsg": "आपका संदेश",
"fbName": "नाम (वैकल्पिक)",
"fbContact": "जवाब चाहिए तो फ़ोन या ईमेल (वैकल्पिक)",
"fbSend": "भेजें",
"fbSending": "भेज रहे हैं…",
"fbThanks": "धन्यवाद! आपकी राय हमें मिल गई।",
"fbFail": "अभी भेज नहीं पाए। थोड़ी देर बाद फिर कोशिश करें।",
"fbNeedMsg": "कृपया छोटा सा संदेश लिखें।",
"fbTypes": [
"सुझाव",
"गलत परिणाम",
"शहर नहीं मिला",
"प्रशंसा",
"अन्य"
],
"lFeedback": "राय",
"sheetMatchTitle": "कुंडली मिलान",
"sheetGroom": "वर",
"sheetBride": "कन्या",
"sheetScore": "मिलान",
"sheetDosha": "दोष साम्य",
"waSite": "परिवार के साथ साझा करें",
"waHoro": "शुभ जातक पर मेरी कुंडली — {name}राशि: {rasi}, नक्षत्र: {star}, लग्न: {lagna}। अपनी कुंडली मुफ़्त देखें:",
"waMatch": "शुभ जातक पर कुंडली मिलान: {score} — {verdict}। अपना मिलान मुफ़्त देखें:",
"waSiteMsg": "मुफ़्त जन्म कुंडली, कुंडली मिलान और दैनिक पंचांग — हिंदी, तमिल, तेलुगु, कन्नड़, मलयालम और अंग्रेज़ी में। शुभ जातक:",
"visitsLbl": "बार देखा गया",
"lGuide": "मार्गदर्शिका",
"lAbout": "हमारे बारे में",
"lPrivacy": "गोपनीयता",
"lTerms": "शर्तें",
"adLabel": "विज्ञापन",
"jathagamBtn": "पारंपरिक कुंडली",
"father": "पिता का नाम",
"mother": "माता का नाम",
"gothram": "गोत्र (वैकल्पिक)",
"printNow": "प्रिंट",
"close": "बंद करें",
"tamilDate": "तमिल तिथि",
"starLord": "नक्षत्र स्वामी",
"sunrise": "सूर्योदय",
"sunset": "सूर्यास्त",
"nazhigai": "जन्म घटी",
"beforeSunriseNote": "सूर्योदय से पहले जन्म, इसलिए पंचांग का दिन पिछली तारीख का है।",
"varusham": "वर्ष",
"transits": "वर्तमान गोचर",
"transitSub": "आज की ग्रह स्थिति, आपकी चंद्र राशि ({r}) से गिनकर।",
"fromMoonH": "चंद्र से",
"fromLagnaH": "लग्न से",
"sadeSati": "साढ़ेसाती",
"sadePart": [
"",
"पहला चरण",
"दूसरा चरण (जन्म राशि पर)",
"तीसरा चरण"
],
"ashtama": "अष्टम शनि (ढैय्या)",
"ardhashtama": "चतुर्थ शनि (ढैय्या)",
"kandaka": "कंटक शनि (सप्तम)",
"saturnClear": "चंद्र राशि से शनि साढ़ेसाती, ढैय्या या कंटक स्थिति में नहीं है।",
"guruGood": "गुरु चंद्र राशि से शुभ भाव (2, 5, 7, 9 या 11) में गोचर कर रहे हैं।",
"guruNeutral": "इस समय गुरु का गोचर कम सहायक भाव में है।",
"share": "साझा लिंक कॉपी करें",
"copied": "लिंक कॉपी हुआ",
"nodeType": "राहु / केतु",
"nodeMean": "मध्यम (Mean)",
"nodeTrue": "स्पष्ट (True)",
"rulesNote": "नियम सामान्य दक्षिण भारतीय (तिरुक्कणित) पद्धति के अनुसार: कन्या के नक्षत्र से वर के नक्षत्र तक गिनती; रज्जु और वेधै निर्णायक। कुछ नियमों पर ज्योतिषियों में मतभेद है।",
"langName": "हिन्दी",
"langLabel": "भाषा",
"tradLabel": "परंपरा",
"tr_ta": "तमिल",
"tr_ml": "केरल",
"tr_te": "तेलुगु",
"tr_kn": "कन्नड़",
"tr_hi": "उत्तर भारतीय",
"chartStyle": "चार्ट शैली",
"southStyle": "दक्षिण भारतीय",
"northStyle": "उत्तर भारतीय",
"cal_ta": "तमिल तिथि",
"cal_ml": "मलयालम तिथि",
"cal_te": "तेलुगु पंचांग",
"cal_kn": "कन्नड़ पंचांग",
"cal_hi": "हिंदू पंचांग",
"lunarMonths": [
"चैत्र",
"वैशाख",
"ज्येष्ठ",
"आषाढ़",
"श्रावण",
"भाद्रपद",
"आश्विन",
"कार्तिक",
"मार्गशीर्ष",
"पौष",
"माघ",
"फाल्गुन"
],
"adhika": "अधिक",
"samvFmt": "{name} संवत्सर",
"shakaFmt": "शक {n}",
"vikramFmt": "विक्रम संवत {n}",
"kollamFmt": "कोल्लम वर्ष {n}",
"pakShort": [
"शुक्ल",
"कृष्ण"
],
"poruthamTab": "10 पोरुथम",
"gunaTab": "36 गुण (अष्टकूट)",
"k_varna": "वर्ण",
"k_vashya": "वश्य",
"k_tara": "तारा",
"k_yoni": "योनि",
"k_maitri": "ग्रह मैत्री",
"k_gana": "गण",
"k_bhakoot": "भकूट",
"k_nadi": "नाड़ी",
"mk_varna": "आध्यात्मिक और कार्य अनुकूलता",
"mk_vashya": "परस्पर आकर्षण और प्रभाव",
"mk_tara": "स्वास्थ्य और भाग्य",
"mk_yoni": "शारीरिक अनुकूलता",
"mk_maitri": "मानसिक अनुकूलता और मित्रता",
"mk_gana": "स्वभाव",
"mk_bhakoot": "परिवार का कल्याण, समृद्धि और प्रेम",
"mk_nadi": "स्वास्थ्य और संतान (सबसे महत्वपूर्ण)",
"points": "अंक",
"gunaOutOf": "36 में से",
"gunaScore": "गुण मिलान",
"gvd_excellent": "आठों कूटों में बहुत अच्छा मेल।",
"gvd_good": "36 गुण पद्धति से अच्छा मिलान।",
"gvd_average": "स्वीकार्य (18 या अधिक), पर निर्णय से पहले पूरी कुंडली देखें।",
"gvd_notRecommended": "18 से कम गुण; विस्तृत कुंडली अध्ययन के बिना परंपरा यह मिलान अनुशंसित नहीं करती।",
"nadiDosha": "नाड़ी दोष",
"nadiDoshaNote": "दोनों की नाड़ी एक है; परंपरा में इसे गंभीर दोष माना जाता है।",
"bhakootDosha": "भकूट दोष",
"doshaCancelledGen": "है, पर पारंपरिक अपवाद से निरस्त",
"varnaN": [
"",
"शूद्र",
"वैश्य",
"क्षत्रिय",
"ब्राह्मण"
],
"vashyaN": [
"चतुष्पद",
"मानव",
"जलचर",
"वनचर",
"कीट"
],
"nadiN": [
"आदि",
"मध्य",
"अंत्य"
],
"gunaRules": "अष्टकूट (गुण मिलान): 8 कूट, 36 अंक। 18 या अधिक स्वीकार्य; नाड़ी और भकूट दोष अलग से देखे जाते हैं। कुछ बिंदुओं पर परंपराओं में मतभेद है।",
"papaTitle": "पाप साम्य (केरल)",
"papaPts": "{n} पाप अंक",
"papaOk": "संतुलित — कन्या के पाप अंक वर से अधिक नहीं हैं।",
"papaBad": "असंतुलित — कन्या के पाप अंक वर से अधिक हैं।",
"papaRule": "लग्न, चंद्र और शुक्र से 1, 2, 4, 7, 8 या 12वें भाव में सूर्य, मंगल, शनि और राहु; प्रत्येक का एक अंक।",
"settingsT": "सेटिंग्स",
"tradHint": "आपकी परंपरा के अनुसार पंचांग, कुंडली शैली, मंगल दोष नियम, मिलान पद्धति और प्रिंट डिज़ाइन तय होते हैं।",
"shakaShort": "शक",
"aiAbout": "AI फलादेश (वैकल्पिक)",
"trySample": "नमूना देखें",
"recentT": "हाल के",
"clearT": "हटाएँ",
"aiReport": "इस फलादेश की शिकायत करें",
"aiNote2": "AI (Google Gemini) द्वारा लिखा गया। कुछ गलत या आपत्तिजनक हो तो:",
"lNaks": "27 नक्षत्र",
"shareImg": "कुंडली चित्र",
"imgReady": "चित्र सहेजा गया — WhatsApp पर भेजें",
"famT": "परिवार",
"famSave": "परिवार में सहेजें",
"famSaved": "केवल इस फ़ोन में सहेजा गया",
"famDel": "{name} को परिवार से हटाएँ?",
"famName": "पहले नाम लिखें",
"lCal": "व्रत-त्योहार कैलेंडर",
"lBaby": "बच्चों के नाम",
"lRasi": "12 राशियाँ",
"lPanchCity": "शहरवार पंचांग",
"lHow": "गणना विधि",
"lTemples": "Temple guide (English)",
"lPari": "उपाय (English)",
"pariLink": "पारंपरिक उपाय (English)",
"pariDasa": "{p} महादशा के उपाय (English)",
"exH": "शुभ जातक पर और भी",
"exShort": "और",
"exPanch": "आज की तिथि, नक्षत्र, राहुकाल",
"exCal": "एकादशी, प्रदोष, अमावस्या और त्योहार",
"exNaks": "स्वभाव, मेल खाते नक्षत्र और मिलान",
"exRasi": "स्वामी, नक्षत्र और इस माह का गोचर",
"exBaby": "हर नक्षत्र चरण के नामाक्षर",
"exHow": "विधि और सटीकता",
"tabHome": "होम",
"navMatch": "मिलान",
"navCal": "कैलेंडर",
"navTemples": "मंदिर",
"navFest": "त्योहार",
"navNaks": "नक्षत्र",
"navRasi": "राशियाँ",
"navBaby": "नाम",
"qHoro": "कुंडली बनाएँ",
"qHoroS": "जन्म कुंडली, दशा, दोष और पारंपरिक प्रिंट",
"qMatch": "विवाह मिलान",
"qMatchS": "36 गुण और 10 पोरुत्तम",
"qPanch": "आज का पंचांग",
"qPanchS": "किसी भी शहर का राहुकाल, तिथि, नक्षत्र",
"upcH": "आने वाले पावन दिन",
"upcMore": "पूरा कैलेंडर →",
"upcToday": "आज",
"upcTom": "कल",
"upcIn": "{n} दिन में",
"navVastu": "वास्तु",
"moonrise": "चंद्रोदय",
"moonset": "चंद्रास्त",
"sunRS": "सूर्योदय · सूर्यास्त",
"moonRS": "चंद्रोदय · चंद्रास्त",
"noMoonEv": "आज नहीं",
"weatherL": "{p} का मौसम ↗",
"lookT": "रूप",
"modeL": "दिन / रात",
"palL": "ऐप का रंग",
"soolam": "दिशा शूल (यात्रा टालने की दिशा)",
"dirs4": [
"पूर्व",
"दक्षिण",
"पश्चिम",
"उत्तर"
],
"soolamPari": [
"",
"",
"",
""
],
"nextL": "आगे",
"nextMatchS": "वर-वधू का गुण मिलान देखें",
"bnHoro": "कुंडली",
"todT": "आज का मंदिर",
"todS": "{day} — {graha} का दिन। इसका नवग्रह मंदिर:",
"years60": [
"प्रभव",
"विभव",
"शुक्ल",
"प्रमोदूत",
"प्रजोत्पत्ति",
"आंगीरस",
"श्रीमुख",
"भाव",
"युव",
"धातृ",
"ईश्वर",
"बहुधान्य",
"प्रमाथि",
"विक्रम",
"वृष",
"चित्रभानु",
"स्वभानु",
"तारण",
"पार्थिव",
"व्यय",
"सर्वजित्",
"सर्वधारि",
"विरोधि",
"विकृति",
"खर",
"नंदन",
"विजय",
"जय",
"मन्मथ",
"दुर्मुखि",
"हेविलंबि",
"विलंबि",
"विकारि",
"शार्वरि",
"प्लव",
"शुभकृत्",
"शोभकृत्",
"क्रोधि",
"विश्वावसु",
"पराभव",
"प्लवंग",
"कीलक",
"सौम्य",
"साधारण",
"विरोधिकृत्",
"परिधावि",
"प्रमादीच",
"आनंद",
"राक्षस",
"नल",
"पिंगल",
"कालयुक्ति",
"सिद्धार्थि",
"रौद्रि",
"दुर्मति",
"दुंदुभि",
"रुधिरोद्गारि",
"रक्ताक्षि",
"क्रोधन",
"अक्षय"
],
"yogas": [
"विष्कंभ",
"प्रीति",
"आयुष्मान्",
"सौभाग्य",
"शोभन",
"अतिगंड",
"सुकर्मा",
"धृति",
"शूल",
"गंड",
"वृद्धि",
"ध्रुव",
"व्याघात",
"हर्षण",
"वज्र",
"सिद्धि",
"व्यतीपात",
"वरीयान्",
"परिघ",
"शिव",
"सिद्ध",
"साध्य",
"शुभ",
"शुक्ल",
"ब्रह्म",
"इन्द्र",
"वैधृति"
],
"karanas": [
"बव",
"बालव",
"कौलव",
"तैतिल",
"गर",
"वणिज",
"विष्टि",
"शकुनि",
"चतुष्पाद",
"नाग",
"किंस्तुघ्न"
],
"months": [
"चित्तिरै",
"वैकासि",
"आनि",
"आडि",
"आवणि",
"पुरट्टासि",
"ऐप्पसि",
"कार्त्तिकै",
"मार्गळि",
"तै",
"मासि",
"पंगुनि"
],
"malMonths": [
"मेडम",
"इडवम",
"मिथुनम",
"कर्क्किडकम",
"चिंगम",
"कन्नि",
"तुलाम",
"वृश्चिकम",
"धनु",
"मकरम",
"कुंभम",
"मीनम"
],
"rasisEn": [
"Aries",
"Taurus",
"Gemini",
"Cancer",
"Leo",
"Virgo",
"Libra",
"Scorpio",
"Sagittarius",
"Capricorn",
"Aquarius",
"Pisces"
],
"sloka": "जननी जन्मसौख्यानां वर्धनी कुलसंपदाम् ।<br>पदवी पूर्वपुण्यानां लिख्यते जन्मपत्रिका ॥"
},
"te": {
"appName": "శుభ జాతకం",
"tagline": "మీ భాషలో జాతకం, పొంతన, పంచాంగం",
"tabHoro": "జాతకం",
"tabMatch": "వివాహ పొంతన",
"tabPanch": "పంచాంగం",
"horoTitle": "జన్మ జాతకం",
"horoSub": "జనన వివరాలు ఇవ్వండి. లాహిరి అయనాంశ; చక్రం శైలి, పంచాంగం మీ సంప్రదాయం ప్రకారం.",
"matchTitle": "వివాహ పొంతన",
"matchSub": "వరుడు, వధువు ఇద్దరి జనన వివరాలు ఇవ్వండి. 36 గుణాల (అష్టకూట) మేళనం, 10 పొంతనలు — రెండూ చూడవచ్చు.",
"makeChart": "జాతకం చూడండి",
"doMatch": "పొంతన చూడండి",
"name": "పేరు",
"gender": "లింగం",
"male": "పురుషుడు",
"female": "స్త్రీ",
"dob": "పుట్టిన తేదీ",
"tob": "పుట్టిన సమయం",
"pob": "పుట్టిన ఊరు",
"placeHint": "ఊరు పేరు టైప్ చేసి జాబితా నుండి ఎంచుకోండి",
"advanced": "అక్షాంశం, రేఖాంశం & టైమ్ జోన్",
"lat": "అక్షాంశం",
"lon": "రేఖాంశం",
"tz": "UTC తేడా (ఉదా. +05:30)",
"boy": "వరుడు (అబ్బాయి)",
"girl": "వధువు (అమ్మాయి)",
"searching": "వెతుకుతోంది…",
"noPlace": "ఊరు దొరకలేదు — కింద అక్షాంశం/రేఖాంశం ఇవ్వండి.",
"pickPlace": "దయచేసి జాబితా నుండి ఊరు ఎంచుకోండి లేదా అక్షాంశం ఇవ్వండి.",
"fillAll": "దయచేసి తేదీ, సమయం, ఊరు నింపండి.",
"footer": "గణన: లాహిరి అయనాంశ, సగటు రాహు/కేతు, రాశి భావ పద్ధతి, వింశోత్తరి దశ. జ్యోతిష్యం ఒక సాంప్రదాయ విశ్వాసం; వైద్య, న్యాయ, ఆర్థిక నిర్ణయాలకు దీనిపై మాత్రమే ఆధారపడవద్దు.",
"aiSettings": "AI ఫలితాల సెట్టింగ్‌లు",
"aiSettingsSub": "ఫలితాలను Google Gemini మీ స్వంత API key తో రాస్తుంది. Key మీ బ్రౌజర్ నుండి నేరుగా Google కు మాత్రమే వెళ్తుంది.",
"apiKey": "Gemini API key",
"getKey": "Google AI Studio లో ఉచిత key పొందండి ↗",
"model": "మోడల్",
"remember": "ఈ బ్రౌజర్‌లో key గుర్తుంచుకో",
"save": "భద్రపరచు",
"cancel": "రద్దు",
"clearKey": "Key తొలగించు",
"summary": "ముఖ్య వివరాలు",
"lagna": "లగ్నం",
"rasi": "రాశి (చంద్ర రాశి)",
"star": "నక్షత్రం",
"tamilMonth": "తమిళ మాసం",
"tithi": "తిథి",
"yoga": "యోగం",
"karana": "కరణం",
"weekday": "వారం",
"ayan": "అయనాంశ",
"rasiChart": "రాశి చక్రం",
"navChart": "నవాంశ చక్రం",
"planets": "గ్రహ స్థితి",
"planet": "గ్రహం",
"sign": "రాశి",
"degree": "డిగ్రీ",
"house": "భావం",
"starPada": "నక్షత్రం · పాదం",
"navamsa": "నవాంశ",
"status": "స్థితి",
"exalted": "ఉచ్ఛ",
"debilitated": "నీచ",
"own": "స్వక్షేత్రం",
"retro": "వక్రం",
"combust": "అస్తంగతం",
"dasa": "వింశోత్తరి దశ",
"dasaBal": "జనన కాల దశ శేషం",
"mahadasa": "మహాదశ",
"from": "ప్రారంభం",
"to": "ముగింపు",
"current": "ప్రస్తుతం",
"bhuktis": "ప్రస్తుత మహాదశలో అంతర్దశలు",
"bhukti": "అంతర్దశ",
"doshas": "దోష పరిశీలన",
"chevvai": "కుజ దోషం",
"rahuKetu": "రాహు–కేతు (సర్ప) దోషం",
"kalaSarpa": "కాలసర్ప యోగం",
"present": "ఉంది",
"absent": "లేదు",
"cancelled": "ఉంది, కానీ నివారణ అయింది",
"chevDet": "{ref} {h}వ భావంలో కుజుడు.",
"chevNone": "లగ్నం లేదా చంద్రుని నుండి {houses} భావాల్లో కుజుడు లేడు.",
"chevCancel": " కుజుడు ఉన్న రాశి వల్ల దోషం నివారణ అవుతుంది.",
"fromLagna": "లగ్నం నుండి",
"fromMoon": "చంద్రుని నుండి",
"rkDet": "రాహువు {r}వ భావంలో, కేతువు {k}వ భావంలో.",
"rkRule": "లగ్నం నుండి 1, 2, 7, 8 భావాల్లో రాహువు లేదా కేతువు ఉంటే లెక్కిస్తారు.",
"ksDet": "ఏడు గ్రహాలూ రాహు–కేతు అక్షానికి ఒకే వైపు ఉన్నాయి.",
"ksNone": "గ్రహాలు రాహు–కేతు అక్షానికి రెండు వైపులా ఉన్నాయి.",
"aiTitle": "జ్యోతిష్యుల ఫలితాలు",
"aiBtn": "నా ఫలితాలు రాయి",
"aiMatchBtn": "పొంతన విశ్లేషణ రాయి",
"aiNeedKey": "రాత ఫలితాల కోసం సెట్టింగ్‌లలో (గేర్ ఐకాన్) Gemini API key చేర్చండి.",
"aiWorking": "రాస్తోంది…",
"aiRetry": "మళ్ళీ ప్రయత్నించండి",
"print": "ప్రింట్ / PDF",
"years": "సంవత్సరాలు",
"yrs": "సం",
"mos": "నె",
"matchScore": "పొంతన స్కోరు",
"outOf": "10 లో",
"poruthams": "10 పొంతనలు (దశ కూటములు)",
"porutham": "కూటమి",
"result": "ఫలితం",
"meaning": "దేనిని సూచిస్తుంది",
"good": "ఉత్తమం",
"medium": "మధ్యమం",
"bad": "పొంతన లేదు",
"v_excellent": "అత్యుత్తమ పొంతన",
"v_good": "మంచి పొంతన",
"v_average": "సాధారణ పొంతన",
"v_weak": "బలహీన పొంతన",
"v_notRecommended": "సంప్రదాయం ప్రకారం సిఫారసు చేయరు",
"vd_excellent": "రజ్జు, వేధ సహా దాదాపు అన్ని కూటములు కుదిరాయి.",
"vd_good": "అంగీకారయోగ్యమైన పొంతన; రజ్జు, వేధ సరిగా ఉన్నాయి.",
"vd_average": "కొన్ని కూటములు బలహీనం; నిర్ణయానికి ముందు పూర్తి జాతకాలు చూడండి.",
"vd_weak": "చాలా తక్కువ కూటములు కుదిరాయి.",
"vd_notRecommended": "రజ్జు లేదా వేధ కుదరలేదు. మొత్తం స్కోరు ఎంతైనా, సంప్రదాయం దీనిని తీవ్ర దోషంగా భావిస్తుంది.",
"doshaCompat": "దోష సామ్యం",
"balanced": "సమానం",
"unbalanced": "సమానం కాదు",
"chevBoth": "కుజ దోషం",
"rkBoth": "రాహు–కేతు దోషం",
"yes": "ఉంది",
"no": "లేదు",
"compatNote": "ఇద్దరికీ ఒకే దోషం ఉండటం, లేదా ఇద్దరికీ లేకపోవడం మంచిదని సంప్రదాయం చెబుతుంది.",
"bothCharts": "ఇద్దరి జాతకాలు",
"p_dinam": "దిన కూటమి",
"p_ganam": "గణ కూటమి",
"p_mahendram": "మాహేంద్ర కూటమి",
"p_streeDeergham": "స్త్రీ దీర్ఘ కూటమి",
"p_yoni": "యోని కూటమి",
"p_rasi": "రాశి కూటమి",
"p_rasiAdhipathi": "రాశ్యాధిపతి కూటమి",
"p_vasyam": "వశ్య కూటమి",
"p_rajju": "రజ్జు కూటమి",
"p_vedhai": "వేధ కూటమి",
"m_dinam": "రోజువారీ ఆరోగ్యం, సామరస్యం",
"m_ganam": "స్వభావం (దేవ / మనుష్య / రాక్షస)",
"m_mahendram": "సంతానం, సంపద",
"m_streeDeergham": "భార్య సౌభాగ్యం, శ్రేయస్సు",
"m_yoni": "శారీరక అనుకూలత",
"m_rasi": "కుటుంబ సామరస్యం, వంశాభివృద్ధి",
"m_rasiAdhipathi": "రాశ్యాధిపతుల మైత్రి",
"m_vasyam": "పరస్పర ఆకర్షణ, అనురాగం",
"m_rajju": "దాంపత్య దీర్ఘాయువు (అత్యంత ముఖ్యం)",
"m_vedhai": "అడ్డంకుల నుండి విముక్తి",
"critical": "ముఖ్యం",
"countLbl": "లెక్క {n}",
"gana": [
"దేవ",
"మనుష్య",
"రాక్షస"
],
"rajjuN": [
"శిరో రజ్జు",
"కంఠ రజ్జు",
"ఉదర రజ్జు",
"కటి రజ్జు",
"పాద రజ్జు"
],
"yoniN": [
"గుర్రం",
"ఏనుగు",
"మేక",
"పాము",
"కుక్క",
"పిల్లి",
"ఎలుక",
"ఆవు",
"దున్నపోతు",
"పులి",
"జింక",
"కోతి",
"ముంగిస",
"సింహం"
],
"rasis": [
"మేషం",
"వృషభం",
"మిథునం",
"కర్కాటకం",
"సింహం",
"కన్య",
"తుల",
"వృశ్చికం",
"ధనుస్సు",
"మకరం",
"కుంభం",
"మీనం"
],
"naks": [
"అశ్విని",
"భరణి",
"కృత్తిక",
"రోహిణి",
"మృగశిర",
"ఆర్ద్ర",
"పునర్వసు",
"పుష్యమి",
"ఆశ్లేష",
"మఖ",
"పుబ్బ",
"ఉత్తర",
"హస్త",
"చిత్త",
"స్వాతి",
"విశాఖ",
"అనూరాధ",
"జ్యేష్ఠ",
"మూల",
"పూర్వాషాఢ",
"ఉత్తరాషాఢ",
"శ్రవణం",
"ధనిష్ఠ",
"శతభిషం",
"పూర్వాభాద్ర",
"ఉత్తరాభాద్ర",
"రేవతి"
],
"pl": {
"Sun": "సూర్యుడు",
"Moon": "చంద్రుడు",
"Mars": "కుజుడు",
"Mercury": "బుధుడు",
"Jupiter": "గురువు",
"Venus": "శుక్రుడు",
"Saturn": "శని",
"Rahu": "రాహువు",
"Ketu": "కేతువు"
},
"ab": {
"Sun": "సూ",
"Moon": "చం",
"Mars": "కు",
"Mercury": "బు",
"Jupiter": "గు",
"Venus": "శు",
"Saturn": "శ",
"Rahu": "రా",
"Ketu": "కే",
"Asc": "ల"
},
"rAb": "వ",
"tithis": [
"పాడ్యమి",
"విదియ",
"తదియ",
"చవితి",
"పంచమి",
"షష్ఠి",
"సప్తమి",
"అష్టమి",
"నవమి",
"దశమి",
"ఏకాదశి",
"ద్వాదశి",
"త్రయోదశి",
"చతుర్దశి"
],
"pournami": "పౌర్ణమి",
"amavasai": "అమావాస్య",
"shukla": "శుక్ల పక్షం",
"krishna": "కృష్ణ పక్షం",
"days": [
"ఆదివారం",
"సోమవారం",
"మంగళవారం",
"బుధవారం",
"గురువారం",
"శుక్రవారం",
"శనివారం"
],
"center": "రాశి",
"centerNav": "నవాంశ",
"weekdayNote": "పంచాంగ తేదీ, వారం, వివరాలు జన్మస్థలంలో సూర్యోదయం నుండి సూర్యోదయం వరకు ఉన్న రోజు ప్రకారం.",
"appPitch": "Android యాప్ — ప్రకటనలు లేవు, ఇంటర్నెట్ లేకుండానూ పనిచేస్తుంది, సాంప్రదాయ జాతకం ప్రింట్ చేయండి.",
"getApp": "యాప్ పొందండి · ₹10",
"printInApp": "యాప్‌లో ప్రింట్ / PDF · ₹10",
"previewWm": "నమూనా · శుభ జాతకం యాప్",
"heroTitle": "మీ జాతకం, సంప్రదాయ పద్ధతిలో",
"heroSub": "ఖచ్చితమైన జాతకం, వివాహ పొంతన, రోజువారీ పంచాంగం — ఉచితం, తెలుగుతో సహా 6 భాషల్లో.",
"todayLbl": "ఈరోజు",
"seeFull": "పూర్తి పంచాంగం ›",
"panchTitle": "నిత్య పంచాంగం",
"panchSub": "మీ ఊరికి తిథి, నక్షత్రం, యోగం, కరణం, శుభ–అశుభ సమయాలు.",
"panchPlace": "ఊరు",
"panchDate": "తేదీ",
"today": "ఈరోజు",
"till": "వరకు",
"then": "తర్వాత",
"rahuKalam": "రాహు కాలం",
"yamagandam": "యమగండం",
"kuligai": "గుళిక కాలం",
"abhijit": "అభిజిత్ ముహూర్తం",
"avoid": "శుభకార్యాలకు వద్దు",
"goodTime": "మంచి సమయం",
"nextDay": "మరుసటి రోజు",
"moonSignToday": "చంద్రుడు",
"sunSignToday": "సూర్యుడు",
"printPdf": "ప్రింట్ / PDF",
"jathagamHint": "మీ సంప్రదాయ శైలిలో జాతక పత్రిక — ప్రింట్ చేయండి లేదా PDF గా భద్రపరచండి.",
"matchPrintHint": "సాంప్రదాయ పొంతన నివేదిక — ప్రింట్ చేయండి లేదా PDF గా భద్రపరచండి.",
"popular": "ప్రముఖ నగరాలు",
"fromMap": "మరిన్ని ఊర్లు",
"placeSel": "ఎంచుకున్నది",
"placeAuto": "వాడుతున్నది",
"typeMore": "మరిన్ని ఊర్ల కోసం టైప్ చేస్తూ ఉండండి",
"noMatch": "ఊరు దొరకలేదు. మరో స్పెల్లింగ్ ప్రయత్నించండి, లేదా కింద అక్షాంశం, రేఖాంశం ఇవ్వండి.",
"fbTitle": "మీ అభిప్రాయం చెప్పండి",
"fbSub": "తప్పు ఫలితం, లేని ఊరు, కొత్త ఆలోచన? మీ సందేశం నేరుగా రూపకర్తకు చేరుతుంది.",
"fbRate": "శుభ జాతకం ఎంత ఉపయోగపడింది?",
"fbType": "విషయం",
"fbMsg": "మీ సందేశం",
"fbName": "పేరు (ఐచ్ఛికం)",
"fbContact": "జవాబు కావాలంటే ఫోన్ లేదా ఈమెయిల్ (ఐచ్ఛికం)",
"fbSend": "పంపండి",
"fbSending": "పంపుతోంది…",
"fbThanks": "ధన్యవాదాలు! మీ అభిప్రాయం మాకు చేరింది.",
"fbFail": "ఇప్పుడు పంపలేకపోయాం. కాసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.",
"fbNeedMsg": "దయచేసి చిన్న సందేశం రాయండి.",
"fbTypes": [
"సూచన",
"తప్పు ఫలితం",
"ఊరు లేదు",
"ప్రశంస",
"ఇతరం"
],
"lFeedback": "అభిప్రాయం",
"sheetMatchTitle": "వివాహ పొంతన",
"sheetGroom": "వరుడు",
"sheetBride": "వధువు",
"sheetScore": "పొంతన",
"sheetDosha": "దోష సామ్యం",
"waSite": "కుటుంబంతో పంచుకోండి",
"waHoro": "శుభ జాతకంలో నా జాతకం — {name}రాశి: {rasi}, నక్షత్రం: {star}, లగ్నం: {lagna}. మీ జాతకం ఉచితంగా చూడండి:",
"waMatch": "శుభ జాతకంలో పొంతన: {score} — {verdict}. మీ పొంతన ఉచితంగా చూడండి:",
"waSiteMsg": "ఉచిత జాతకం, వివాహ పొంతన, నిత్య పంచాంగం — తెలుగు, తమిళం, కన్నడ, మలయాళం, హిందీ, ఇంగ్లీష్‌లో. శుభ జాతకం:",
"visitsLbl": "సందర్శనలు",
"lGuide": "మార్గదర్శి",
"lAbout": "మా గురించి",
"lPrivacy": "గోప్యత",
"lTerms": "నిబంధనలు",
"adLabel": "ప్రకటన",
"jathagamBtn": "సాంప్రదాయ జాతకం",
"father": "తండ్రి పేరు",
"mother": "తల్లి పేరు",
"gothram": "గోత్రం (ఐచ్ఛికం)",
"printNow": "ప్రింట్",
"close": "మూసివేయి",
"tamilDate": "తమిళ తేదీ",
"starLord": "నక్షత్రాధిపతి",
"sunrise": "సూర్యోదయం",
"sunset": "సూర్యాస్తమయం",
"nazhigai": "జనన ఘడియలు",
"beforeSunriseNote": "సూర్యోదయానికి ముందు జననం, కాబట్టి పంచాంగ దినం ముందు తేదీది.",
"varusham": "సంవత్సరం",
"transits": "ప్రస్తుత గోచారం",
"transitSub": "ఈరోజు గ్రహ స్థితి, మీ చంద్ర రాశి ({r}) నుండి లెక్కించి.",
"fromMoonH": "చంద్రుని నుండి",
"fromLagnaH": "లగ్నం నుండి",
"sadeSati": "ఏలినాటి శని",
"sadePart": [
"",
"మొదటి దశ",
"రెండవ దశ (జన్మ శని)",
"మూడవ దశ"
],
"ashtama": "అష్టమ శని",
"ardhashtama": "అర్ధాష్టమ శని",
"kandaka": "కంటక శని",
"saturnClear": "చంద్ర రాశి నుండి ఏలినాటి, అష్టమ, అర్ధాష్టమ లేదా కంటక శని లేదు.",
"guruGood": "గురువు చంద్ర రాశి నుండి శుభ స్థానంలో (2, 5, 7, 9, 11) గోచరిస్తున్నారు.",
"guruNeutral": "ఈ కాలంలో గురు గోచారం అంత అనుకూలంగా లేదు.",
"share": "షేర్ లింక్ కాపీ చేయి",
"copied": "లింక్ కాపీ అయింది",
"nodeType": "రాహు / కేతు",
"nodeMean": "సగటు (Mean)",
"nodeTrue": "స్పష్ట (True)",
"rulesNote": "నియమాలు సాధారణ దక్షిణ భారత (తిరుక్కణిత) పద్ధతిలో: వధువు నక్షత్రం నుండి వరుని నక్షత్రం వరకు లెక్క; రజ్జు, వేధ నిర్ణయాత్మకం. కొన్ని నియమాలపై జ్యోతిష్యుల మధ్య భేదాలున్నాయి.",
"langName": "తెలుగు",
"langLabel": "భాష",
"tradLabel": "సంప్రదాయం",
"tr_ta": "తమిళ",
"tr_ml": "కేరళ",
"tr_te": "తెలుగు",
"tr_kn": "కన్నడ",
"tr_hi": "ఉత్తర భారత",
"chartStyle": "చక్రం శైలి",
"southStyle": "దక్షిణ భారత",
"northStyle": "ఉత్తర భారత",
"cal_ta": "తమిళ తేదీ",
"cal_ml": "మలయాళ తేదీ",
"cal_te": "తెలుగు పంచాంగం",
"cal_kn": "కన్నడ పంచాంగం",
"cal_hi": "హిందూ పంచాంగం",
"lunarMonths": [
"చైత్రం",
"వైశాఖం",
"జ్యేష్ఠం",
"ఆషాఢం",
"శ్రావణం",
"భాద్రపదం",
"ఆశ్వయుజం",
"కార్తీకం",
"మార్గశిరం",
"పుష్యం",
"మాఘం",
"ఫాల్గుణం"
],
"adhika": "అధిక",
"samvFmt": "{name} నామ సంవత్సరం",
"shakaFmt": "శాలివాహన శకం {n}",
"vikramFmt": "విక్రమ సంవత్ {n}",
"kollamFmt": "కొల్లం సంవత్సరం {n}",
"pakShort": [
"శుద్ధ",
"బహుళ"
],
"poruthamTab": "10 పొంతనలు",
"gunaTab": "36 గుణాలు (అష్టకూట)",
"k_varna": "వర్ణ",
"k_vashya": "వశ్య",
"k_tara": "తార",
"k_yoni": "యోని",
"k_maitri": "గ్రహ మైత్రి",
"k_gana": "గణ",
"k_bhakoot": "భకూట (రాశి)",
"k_nadi": "నాడి",
"mk_varna": "ఆధ్యాత్మిక, వృత్తి అనుకూలత",
"mk_vashya": "పరస్పర ఆకర్షణ",
"mk_tara": "ఆరోగ్యం, అదృష్టం",
"mk_yoni": "శారీరక అనుకూలత",
"mk_maitri": "మానసిక అనుకూలత, స్నేహం",
"mk_gana": "స్వభావం",
"mk_bhakoot": "కుటుంబ క్షేమం, సంపద, ప్రేమ",
"mk_nadi": "ఆరోగ్యం, సంతానం (అత్యంత ముఖ్యం)",
"points": "గుణాలు",
"gunaOutOf": "36 లో",
"gunaScore": "గుణ మేళనం",
"gvd_excellent": "ఎనిమిది కూటాల్లోనూ చాలా మంచి పొంతన.",
"gvd_good": "36 గుణాల పద్ధతిలో మంచి పొంతన.",
"gvd_average": "అంగీకారయోగ్యం (18 లేదా ఎక్కువ), కానీ నిర్ణయానికి ముందు పూర్తి జాతకాలు చూడండి.",
"gvd_notRecommended": "18 కంటే తక్కువ గుణాలు; వివరమైన జాతక పరిశీలన లేకుండా సంప్రదాయం దీనిని సిఫారసు చేయదు.",
"nadiDosha": "నాడీ దోషం",
"nadiDoshaNote": "ఇద్దరిదీ ఒకే నాడి; సంప్రదాయంలో ఇది తీవ్రమైన దోషం.",
"bhakootDosha": "భకూట దోషం",
"doshaCancelledGen": "ఉంది, కానీ సంప్రదాయ మినహాయింపుతో నివారణ",
"varnaN": [
"",
"శూద్ర",
"వైశ్య",
"క్షత్రియ",
"బ్రాహ్మణ"
],
"vashyaN": [
"చతుష్పాద",
"మానవ",
"జలచర",
"వనచర",
"కీటక"
],
"nadiN": [
"ఆది",
"మధ్య",
"అంత్య"
],
"gunaRules": "అష్టకూట (గుణ మేళనం): 8 కూటాలు, 36 గుణాలు. 18 లేదా ఎక్కువ అంగీకారయోగ్యం; నాడీ, భకూట దోషాలు వేరుగా చూస్తారు. కొన్ని అంశాలపై సంప్రదాయాల మధ్య భేదాలున్నాయి.",
"papaTitle": "పాప సామ్యం (కేరళ)",
"papaPts": "{n} పాప బిందువులు",
"papaOk": "సమానం — వధువు పాప బిందువులు వరుని కంటే ఎక్కువ కాదు.",
"papaBad": "సమానం కాదు — వధువుకు వరుని కంటే ఎక్కువ పాప బిందువులు.",
"papaRule": "లగ్నం, చంద్రుడు, శుక్రుని నుండి 1, 2, 4, 7, 8, 12 భావాల్లో సూర్య, కుజ, శని, రాహువు; ఒక్కొక్కటికి ఒక బిందువు.",
"settingsT": "సెట్టింగ్‌లు",
"tradHint": "మీ సంప్రదాయం ప్రకారం పంచాంగం, చక్ర శైలి, కుజ దోష నియమం, పొంతన పద్ధతి, ముద్రణ రూపం మారుతాయి.",
"shakaShort": "శక",
"aiAbout": "AI ఫలితాలు (ఐచ్ఛికం)",
"trySample": "నమూనా చూడండి",
"recentT": "ఇటీవలివి",
"clearT": "తొలగించు",
"aiReport": "ఈ ఫలితాన్ని నివేదించండి",
"aiNote2": "AI (Google Gemini) రాసింది. ఏదైనా తప్పు లేదా అభ్యంతరకరంగా ఉంటే:",
"lNaks": "27 నక్షత్రాలు",
"shareImg": "చక్రం చిత్రం",
"imgReady": "చిత్రం సేవ్ అయింది — WhatsApp లో పంచుకోండి",
"famT": "కుటుంబం",
"famSave": "కుటుంబంలో సేవ్ చేయండి",
"famSaved": "ఈ ఫోన్‌లో మాత్రమే సేవ్ అయింది",
"famDel": "{name} — కుటుంబం నుండి తీసివేయాలా?",
"famName": "ముందుగా పేరు నమోదు చేయండి",
"lCal": "పండుగల క్యాలెండర్",
"lBaby": "పిల్లల పేర్లు",
"lRasi": "12 రాశులు",
"lPanchCity": "నగరాల పంచాంగం",
"lHow": "లెక్కింపు విధానం",
"lTemples": "Temple guide (English)",
"lPari": "పరిహారం (English)",
"pariLink": "సంప్రదాయ పరిహారాలు (English)",
"pariDasa": "{p} దశ పరిహారం (English)",
"exH": "శుభ జాతకంలో మరిన్ని",
"exShort": "మరిన్ని",
"exPanch": "నేటి తిథి, నక్షత్రం, రాహుకాలం",
"exCal": "ఏకాదశి, ప్రదోషం, అమావాస్య, పండుగలు",
"exNaks": "స్వభావం, సరిపోయే నక్షత్రాలు, పొంతన",
"exRasi": "అధిపతి, నక్షత్రాలు, ఈ నెల గోచారం",
"exBaby": "ప్రతి నక్షత్ర పాదానికి పేరు అక్షరం",
"exHow": "విధానం, ఖచ్చితత్వం",
"tabHome": "హోమ్",
"navMatch": "పొంతన",
"navCal": "క్యాలెండర్",
"navTemples": "ఆలయాలు",
"navFest": "పండుగలు",
"navNaks": "నక్షత్రాలు",
"navRasi": "రాశులు",
"navBaby": "పేర్లు",
"qHoro": "జాతకం వేయండి",
"qHoroS": "జాతక చక్రం, దశ, దోషాలు, సంప్రదాయ ప్రింట్",
"qMatch": "వివాహ పొంతన",
"qMatchS": "10 పొంతనలు, 36 గుణాలు",
"qPanch": "నేటి పంచాంగం",
"qPanchS": "ఏ ఊరికైనా రాహుకాలం, తిథి, నక్షత్రం",
"upcH": "రాబోయే పవిత్ర దినాలు",
"upcMore": "పూర్తి క్యాలెండర్ →",
"upcToday": "ఈరోజు",
"upcTom": "రేపు",
"upcIn": "{n} రోజుల్లో",
"panchToday": "నేటి పంచాంగం",
"navVastu": "వాస్తు",
"step1": "దశ 2 / 4",
"step3": "దశ 3 / 4",
"step4": "దశ 4 / 4",
"nextHoroS": "పుట్టిన సమయం నుండి రాశి, నవాంశ, దశ",
"moonrise": "చంద్రోదయం",
"moonset": "చంద్రాస్తమయం",
"sunRS": "సూర్యోదయం · అస్తమయం",
"moonRS": "చంద్రోదయం · అస్తమయం",
"noMoonEv": "ఈరోజు లేదు",
"weatherL": "{p} వాతావరణం ↗",
"lookT": "రూపం",
"modeL": "పగలు / రాత్రి",
"palL": "యాప్ రంగు",
"soolam": "వార శూల (ప్రయాణానికి వద్దనే దిశ)",
"dirs4": [
"తూర్పు",
"దక్షిణం",
"పడమర",
"ఉత్తరం"
],
"soolamPari": [
"",
"",
"",
""
],
"nextL": "తదుపరి",
"nextCalS": "ఏకాదశి, పౌర్ణమి, అమావాస్య, పండుగలు",
"nextMatchS": "వధూవరులకు 10 పొంతనలు చూడండి",
"bnPanch": "పంచాంగం",
"bnCal": "క్యాలెండర్",
"bnHoro": "జాతకం",
"todT": "నేటి ఆలయం",
"todS": "{day} — {graha} దినం. నవగ్రహ ఆలయం:",
"years60": [
"ప్రభవ",
"విభవ",
"శుక్ల",
"ప్రమోదూత",
"ప్రజోత్పత్తి",
"ఆంగీరస",
"శ్రీముఖ",
"భావ",
"యువ",
"ధాతృ",
"ఈశ్వర",
"బహుధాన్య",
"ప్రమాథి",
"విక్రమ",
"వృష",
"చిత్రభాను",
"స్వభాను",
"తారణ",
"పార్థివ",
"వ్యయ",
"సర్వజిత్",
"సర్వధారి",
"విరోధి",
"వికృతి",
"ఖర",
"నందన",
"విజయ",
"జయ",
"మన్మథ",
"దుర్ముఖి",
"హేవిలంబి",
"విలంబి",
"వికారి",
"శార్వరి",
"ప్లవ",
"శుభకృత్",
"శోభకృత్",
"క్రోధి",
"విశ్వావసు",
"పరాభవ",
"ప్లవంగ",
"కీలక",
"సౌమ్య",
"సాధారణ",
"విరోధికృత్",
"పరిధావి",
"ప్రమాదీచ",
"ఆనంద",
"రాక్షస",
"నల",
"పింగల",
"కాలయుక్తి",
"సిద్ధార్థి",
"రౌద్రి",
"దుర్మతి",
"దుందుభి",
"రుధిరోద్గారి",
"రక్తాక్షి",
"క్రోధన",
"అక్షయ"
],
"yogas": [
"విష్కంభ",
"ప్రీతి",
"ఆయుష్మాన్",
"సౌభాగ్య",
"శోభన",
"అతిగండ",
"సుకర్మా",
"ధృతి",
"శూల",
"గండ",
"వృద్ధి",
"ధ్రువ",
"వ్యాఘాత",
"హర్షణ",
"వజ్ర",
"సిద్ధి",
"వ్యతీపాత",
"వరీయాన్",
"పరిఘ",
"శివ",
"సిద్ధ",
"సాధ్య",
"శుభ",
"శుక్ల",
"బ్రహ్మ",
"ఇన్ద్ర",
"వైధృతి"
],
"karanas": [
"బవ",
"బాలవ",
"కౌలవ",
"తైతిల",
"గర",
"వణిజ",
"విష్టి",
"శకుని",
"చతుష్పాద",
"నాగ",
"కింస్తుఘ్న"
],
"months": [
"చిత్తిరై",
"వైకాసి",
"ఆని",
"ఆడి",
"ఆవణి",
"పురట్టాసి",
"ఐప్పసి",
"కార్త్తికై",
"మార్గళి",
"తై",
"మాసి",
"పంగుని"
],
"malMonths": [
"మేడం",
"ఇడవం",
"మిథునం",
"కర్క్కిడకం",
"చింగం",
"కన్ని",
"తులాం",
"వృశ్చికం",
"ధను",
"మకరం",
"కుంభం",
"మీనం"
],
"rasisEn": [
"Aries",
"Taurus",
"Gemini",
"Cancer",
"Leo",
"Virgo",
"Libra",
"Scorpio",
"Sagittarius",
"Capricorn",
"Aquarius",
"Pisces"
],
"sloka": "జననీ జన్మసౌఖ్యానాం వర్ధనీ కులసంపదామ్ ।<br>పదవీ పూర్వపుణ్యానాం లిఖ్యతే జన్మపత్రికా ॥"
},
"kn": {
"appName": "ಶುಭ ಜಾತಕ",
"tagline": "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಜಾತಕ, ಹೊಂದಾಣಿಕೆ, ಪಂಚಾಂಗ",
"tabHoro": "ಜಾತಕ",
"tabMatch": "ವಿವಾಹ ಹೊಂದಾಣಿಕೆ",
"tabPanch": "ಪಂಚಾಂಗ",
"horoTitle": "ಜನ್ಮ ಜಾತಕ",
"horoSub": "ಜನನ ವಿವರಗಳನ್ನು ನೀಡಿ. ಲಾಹಿರಿ ಅಯನಾಂಶ; ಕುಂಡಲಿ ಶೈಲಿ ಮತ್ತು ಪಂಚಾಂಗ ನಿಮ್ಮ ಸಂಪ್ರದಾಯದಂತೆ.",
"matchTitle": "ವಿವಾಹ ಹೊಂದಾಣಿಕೆ",
"matchSub": "ವರ ಮತ್ತು ವಧು ಇಬ್ಬರ ಜನನ ವಿವರಗಳನ್ನು ನೀಡಿ. 36 ಗುಣಗಳ (ಅಷ್ಟಕೂಟ) ಮೇಳನ ಮತ್ತು 10 ಕೂಟಗಳು — ಎರಡನ್ನೂ ನೋಡಬಹುದು.",
"makeChart": "ಜಾತಕ ನೋಡಿ",
"doMatch": "ಹೊಂದಾಣಿಕೆ ನೋಡಿ",
"name": "ಹೆಸರು",
"gender": "ಲಿಂಗ",
"male": "ಪುರುಷ",
"female": "ಸ್ತ್ರೀ",
"dob": "ಜನ್ಮ ದಿನಾಂಕ",
"tob": "ಜನ್ಮ ಸಮಯ",
"pob": "ಜನ್ಮ ಸ್ಥಳ",
"placeHint": "ಊರಿನ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ, ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ",
"advanced": "ಅಕ್ಷಾಂಶ, ರೇಖಾಂಶ ಮತ್ತು ಸಮಯ ವಲಯ",
"lat": "ಅಕ್ಷಾಂಶ",
"lon": "ರೇಖಾಂಶ",
"tz": "UTC ವ್ಯತ್ಯಾಸ (ಉದಾ. +05:30)",
"boy": "ವರ (ಹುಡುಗ)",
"girl": "ವಧು (ಹುಡುಗಿ)",
"searching": "ಹುಡುಕುತ್ತಿದೆ…",
"noPlace": "ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ — ಕೆಳಗೆ ಅಕ್ಷಾಂಶ/ರೇಖಾಂಶ ನೀಡಿ.",
"pickPlace": "ದಯವಿಟ್ಟು ಪಟ್ಟಿಯಿಂದ ಸ್ಥಳ ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ಅಕ್ಷಾಂಶ ನೀಡಿ.",
"fillAll": "ದಯವಿಟ್ಟು ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳ ನೀಡಿ.",
"footer": "ಗಣನೆ: ಲಾಹಿರಿ ಅಯನಾಂಶ, ಸರಾಸರಿ ರಾಹು/ಕೇತು, ರಾಶಿ ಭಾವ ಪದ್ಧತಿ, ವಿಂಶೋತ್ತರಿ ದಶೆ. ಜ್ಯೋತಿಷ್ಯ ಒಂದು ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆ; ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ನಿರ್ಧಾರಗಳಿಗೆ ಇದನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಬೇಡಿ.",
"aiSettings": "AI ಫಲ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
"aiSettingsSub": "ಫಲವನ್ನು Google Gemini ನಿಮ್ಮದೇ API key ಬಳಸಿ ಬರೆಯುತ್ತದೆ. Key ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಿಂದ ನೇರವಾಗಿ Google ಗೆ ಮಾತ್ರ ಹೋಗುತ್ತದೆ.",
"apiKey": "Gemini API key",
"getKey": "Google AI Studio ಯಲ್ಲಿ ಉಚಿತ key ಪಡೆಯಿರಿ ↗",
"model": "ಮಾದರಿ",
"remember": "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ key ನೆನಪಿಡಿ",
"save": "ಉಳಿಸಿ",
"cancel": "ರದ್ದು",
"clearKey": "Key ಅಳಿಸಿ",
"summary": "ಮುಖ್ಯ ವಿವರಗಳು",
"lagna": "ಲಗ್ನ",
"rasi": "ರಾಶಿ (ಚಂದ್ರ ರಾಶಿ)",
"star": "ನಕ್ಷತ್ರ",
"tamilMonth": "ತಮಿಳು ಮಾಸ",
"tithi": "ತಿಥಿ",
"yoga": "ಯೋಗ",
"karana": "ಕರಣ",
"weekday": "ವಾರ",
"ayan": "ಅಯನಾಂಶ",
"rasiChart": "ರಾಶಿ ಕುಂಡಲಿ",
"navChart": "ನವಾಂಶ ಕುಂಡಲಿ",
"planets": "ಗ್ರಹ ಸ್ಥಿತಿ",
"planet": "ಗ್ರಹ",
"sign": "ರಾಶಿ",
"degree": "ಅಂಶ",
"house": "ಭಾವ",
"starPada": "ನಕ್ಷತ್ರ · ಪಾದ",
"navamsa": "ನವಾಂಶ",
"status": "ಸ್ಥಿತಿ",
"exalted": "ಉಚ್ಚ",
"debilitated": "ನೀಚ",
"own": "ಸ್ವಕ್ಷೇತ್ರ",
"retro": "ವಕ್ರ",
"combust": "ಅಸ್ತ",
"dasa": "ವಿಂಶೋತ್ತರಿ ದಶೆ",
"dasaBal": "ಜನನ ಕಾಲದ ದಶಾ ಶೇಷ",
"mahadasa": "ಮಹಾದಶೆ",
"from": "ಆರಂಭ",
"to": "ಮುಕ್ತಾಯ",
"current": "ಪ್ರಸ್ತುತ",
"bhuktis": "ಪ್ರಸ್ತುತ ಮಹಾದಶೆಯ ಭುಕ್ತಿಗಳು",
"bhukti": "ಭುಕ್ತಿ",
"doshas": "ದೋಷ ಪರಿಶೀಲನೆ",
"chevvai": "ಕುಜ ದೋಷ",
"rahuKetu": "ರಾಹು–ಕೇತು (ಸರ್ಪ) ದೋಷ",
"kalaSarpa": "ಕಾಲಸರ್ಪ ಯೋಗ",
"present": "ಇದೆ",
"absent": "ಇಲ್ಲ",
"cancelled": "ಇದೆ, ಆದರೆ ಪರಿಹಾರವಾಗಿದೆ",
"chevDet": "{ref} {h}ನೇ ಭಾವದಲ್ಲಿ ಕುಜ.",
"chevNone": "ಲಗ್ನ ಅಥವಾ ಚಂದ್ರನಿಂದ {houses} ಭಾವಗಳಲ್ಲಿ ಕುಜ ಇಲ್ಲ.",
"chevCancel": " ಕುಜ ಇರುವ ರಾಶಿಯಿಂದ ದೋಷ ಪರಿಹಾರವಾಗುತ್ತದೆ.",
"fromLagna": "ಲಗ್ನದಿಂದ",
"fromMoon": "ಚಂದ್ರನಿಂದ",
"rkDet": "ರಾಹು {r}ನೇ ಭಾವದಲ್ಲಿ, ಕೇತು {k}ನೇ ಭಾವದಲ್ಲಿ.",
"rkRule": "ಲಗ್ನದಿಂದ 1, 2, 7, 8ನೇ ಭಾವಗಳಲ್ಲಿ ರಾಹು ಅಥವಾ ಕೇತು ಇದ್ದರೆ ಎಣಿಸಲಾಗುತ್ತದೆ.",
"ksDet": "ಏಳೂ ಗ್ರಹಗಳು ರಾಹು–ಕೇತು ಅಕ್ಷದ ಒಂದೇ ಬದಿಯಲ್ಲಿವೆ.",
"ksNone": "ಗ್ರಹಗಳು ರಾಹು–ಕೇತು ಅಕ್ಷದ ಎರಡೂ ಬದಿಯಲ್ಲಿವೆ.",
"aiTitle": "ಜ್ಯೋತಿಷಿಗಳ ಫಲ",
"aiBtn": "ನನ್ನ ಫಲ ಬರೆಯಿರಿ",
"aiMatchBtn": "ಹೊಂದಾಣಿಕೆ ವಿಶ್ಲೇಷಣೆ ಬರೆಯಿರಿ",
"aiNeedKey": "ಬರಹದ ಫಲಕ್ಕಾಗಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ (ಗೇರ್ ಐಕಾನ್) Gemini API key ಸೇರಿಸಿ.",
"aiWorking": "ಬರೆಯುತ್ತಿದೆ…",
"aiRetry": "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
"print": "ಮುದ್ರಿಸಿ / PDF",
"years": "ವರ್ಷ",
"yrs": "ವ",
"mos": "ತಿ",
"matchScore": "ಕೂಟ ಅಂಕ",
"outOf": "10 ರಲ್ಲಿ",
"poruthams": "10 ಕೂಟಗಳು",
"porutham": "ಕೂಟ",
"result": "ಫಲಿತಾಂಶ",
"meaning": "ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ",
"good": "ಉತ್ತಮ",
"medium": "ಮಧ್ಯಮ",
"bad": "ಹೊಂದುವುದಿಲ್ಲ",
"v_excellent": "ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ",
"v_good": "ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ",
"v_average": "ಸಾಧಾರಣ ಹೊಂದಾಣಿಕೆ",
"v_weak": "ದುರ್ಬಲ ಹೊಂದಾಣಿಕೆ",
"v_notRecommended": "ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ",
"vd_excellent": "ರಜ್ಜು, ವೇಧ ಸೇರಿ ಬಹುತೇಕ ಕೂಟಗಳು ಹೊಂದುತ್ತವೆ.",
"vd_good": "ಸ್ವೀಕಾರಾರ್ಹ ಹೊಂದಾಣಿಕೆ; ರಜ್ಜು, ವೇಧ ಸರಿಯಾಗಿವೆ.",
"vd_average": "ಕೆಲವು ಕೂಟಗಳು ದುರ್ಬಲ; ನಿರ್ಧಾರಕ್ಕೆ ಮುನ್ನ ಪೂರ್ಣ ಜಾತಕ ನೋಡಿ.",
"vd_weak": "ಕೆಲವೇ ಕೂಟಗಳು ಹೊಂದುತ್ತವೆ.",
"vd_notRecommended": "ರಜ್ಜು ಅಥವಾ ವೇಧ ಹೊಂದುವುದಿಲ್ಲ. ಒಟ್ಟು ಅಂಕ ಎಷ್ಟೇ ಇರಲಿ, ಸಂಪ್ರದಾಯ ಇದನ್ನು ಗಂಭೀರ ದೋಷವೆಂದು ಪರಿಗಣಿಸುತ್ತದೆ.",
"doshaCompat": "ದೋಷ ಸಾಮ್ಯ",
"balanced": "ಸಮ",
"unbalanced": "ಸಮವಲ್ಲ",
"chevBoth": "ಕುಜ ದೋಷ",
"rkBoth": "ರಾಹು–ಕೇತು ದೋಷ",
"yes": "ಇದೆ",
"no": "ಇಲ್ಲ",
"compatNote": "ಇಬ್ಬರಿಗೂ ಒಂದೇ ದೋಷ ಇರುವುದು, ಅಥವಾ ಇಬ್ಬರಿಗೂ ಇಲ್ಲದಿರುವುದು ಒಳ್ಳೆಯದೆಂದು ಸಂಪ್ರದಾಯ ಹೇಳುತ್ತದೆ.",
"bothCharts": "ಇಬ್ಬರ ಜಾತಕಗಳು",
"p_dinam": "ದಿನ ಕೂಟ",
"p_ganam": "ಗಣ ಕೂಟ",
"p_mahendram": "ಮಾಹೇಂದ್ರ ಕೂಟ",
"p_streeDeergham": "ಸ್ತ್ರೀ ದೀರ್ಘ ಕೂಟ",
"p_yoni": "ಯೋನಿ ಕೂಟ",
"p_rasi": "ರಾಶಿ ಕೂಟ",
"p_rasiAdhipathi": "ರಾಶ್ಯಾಧಿಪತಿ ಕೂಟ",
"p_vasyam": "ವಶ್ಯ ಕೂಟ",
"p_rajju": "ರಜ್ಜು ಕೂಟ",
"p_vedhai": "ವೇಧ ಕೂಟ",
"m_dinam": "ದಿನನಿತ್ಯದ ಆರೋಗ್ಯ, ಸಾಮರಸ್ಯ",
"m_ganam": "ಸ್ವಭಾವ (ದೇವ / ಮನುಷ್ಯ / ರಾಕ್ಷಸ)",
"m_mahendram": "ಸಂತಾನ, ಸಂಪತ್ತು",
"m_streeDeergham": "ಪತ್ನಿಯ ಸೌಭಾಗ್ಯ, ಕ್ಷೇಮ",
"m_yoni": "ದೈಹಿಕ ಹೊಂದಾಣಿಕೆ",
"m_rasi": "ಕುಟುಂಬ ಸಾಮರಸ್ಯ, ವಂಶಾಭಿವೃದ್ಧಿ",
"m_rasiAdhipathi": "ರಾಶ್ಯಾಧಿಪತಿಗಳ ಮೈತ್ರಿ",
"m_vasyam": "ಪರಸ್ಪರ ಆಕರ್ಷಣೆ, ಪ್ರೀತಿ",
"m_rajju": "ದಾಂಪತ್ಯದ ದೀರ್ಘಾಯುಷ್ಯ (ಅತ್ಯಂತ ಮುಖ್ಯ)",
"m_vedhai": "ಅಡೆತಡೆಗಳಿಂದ ಮುಕ್ತಿ",
"critical": "ಮುಖ್ಯ",
"countLbl": "ಎಣಿಕೆ {n}",
"gana": [
"ದೇವ",
"ಮನುಷ್ಯ",
"ರಾಕ್ಷಸ"
],
"rajjuN": [
"ಶಿರೋ ರಜ್ಜು",
"ಕಂಠ ರಜ್ಜು",
"ಉದರ ರಜ್ಜು",
"ಕಟಿ ರಜ್ಜು",
"ಪಾದ ರಜ್ಜು"
],
"yoniN": [
"ಕುದುರೆ",
"ಆನೆ",
"ಮೇಕೆ",
"ಹಾವು",
"ನಾಯಿ",
"ಬೆಕ್ಕು",
"ಇಲಿ",
"ಹಸು",
"ಕೋಣ",
"ಹುಲಿ",
"ಜಿಂಕೆ",
"ಕೋತಿ",
"ಮುಂಗುಸಿ",
"ಸಿಂಹ"
],
"rasis": [
"ಮೇಷ",
"ವೃಷಭ",
"ಮಿಥುನ",
"ಕರ್ಕಾಟಕ",
"ಸಿಂಹ",
"ಕನ್ಯಾ",
"ತುಲಾ",
"ವೃಶ್ಚಿಕ",
"ಧನು",
"ಮಕರ",
"ಕುಂಭ",
"ಮೀನ"
],
"naks": [
"ಅಶ್ವಿನಿ",
"ಭರಣಿ",
"ಕೃತ್ತಿಕಾ",
"ರೋಹಿಣಿ",
"ಮೃಗಶಿರಾ",
"ಆರ್ದ್ರಾ",
"ಪುನರ್ವಸು",
"ಪುಷ್ಯ",
"ಆಶ್ಲೇಷಾ",
"ಮಖಾ",
"ಪೂರ್ವಾ ಫಾಲ್ಗುಣಿ",
"ಉತ್ತರಾ ಫಾಲ್ಗುಣಿ",
"ಹಸ್ತ",
"ಚಿತ್ತಾ",
"ಸ್ವಾತಿ",
"ವಿಶಾಖಾ",
"ಅನುರಾಧಾ",
"ಜ್ಯೇಷ್ಠಾ",
"ಮೂಲಾ",
"ಪೂರ್ವಾಷಾಢಾ",
"ಉತ್ತರಾಷಾಢಾ",
"ಶ್ರವಣ",
"ಧನಿಷ್ಠಾ",
"ಶತಭಿಷಾ",
"ಪೂರ್ವಾಭಾದ್ರಪದ",
"ಉತ್ತರಾಭಾದ್ರಪದ",
"ರೇವತಿ"
],
"pl": {
"Sun": "ರವಿ",
"Moon": "ಚಂದ್ರ",
"Mars": "ಕುಜ",
"Mercury": "ಬುಧ",
"Jupiter": "ಗುರು",
"Venus": "ಶುಕ್ರ",
"Saturn": "ಶನಿ",
"Rahu": "ರಾಹು",
"Ketu": "ಕೇತು"
},
"ab": {
"Sun": "ರ",
"Moon": "ಚಂ",
"Mars": "ಕು",
"Mercury": "ಬು",
"Jupiter": "ಗು",
"Venus": "ಶು",
"Saturn": "ಶ",
"Rahu": "ರಾ",
"Ketu": "ಕೇ",
"Asc": "ಲ"
},
"rAb": "ವ",
"tithis": [
"ಪಾಡ್ಯ",
"ಬಿದಿಗೆ",
"ತದಿಗೆ",
"ಚೌತಿ",
"ಪಂಚಮಿ",
"ಷಷ್ಠಿ",
"ಸಪ್ತಮಿ",
"ಅಷ್ಟಮಿ",
"ನವಮಿ",
"ದಶಮಿ",
"ಏಕಾದಶಿ",
"ದ್ವಾದಶಿ",
"ತ್ರಯೋದಶಿ",
"ಚತುರ್ದಶಿ"
],
"pournami": "ಹುಣ್ಣಿಮೆ",
"amavasai": "ಅಮಾವಾಸ್ಯೆ",
"shukla": "ಶುಕ್ಲ ಪಕ್ಷ",
"krishna": "ಕೃಷ್ಣ ಪಕ್ಷ",
"days": [
"ಭಾನುವಾರ",
"ಸೋಮವಾರ",
"ಮಂಗಳವಾರ",
"ಬುಧವಾರ",
"ಗುರುವಾರ",
"ಶುಕ್ರವಾರ",
"ಶನಿವಾರ"
],
"center": "ರಾಶಿ",
"centerNav": "ನವಾಂಶ",
"weekdayNote": "ಪಂಚಾಂಗ ದಿನಾಂಕ, ವಾರ ಮತ್ತು ವಿವರಗಳು ಜನ್ಮಸ್ಥಳದ ಸೂರ್ಯೋದಯದಿಂದ ಸೂರ್ಯೋದಯದವರೆಗಿನ ದಿನದಂತೆ.",
"appPitch": "Android ಆ್ಯಪ್ — ಜಾಹೀರಾತು ಇಲ್ಲ, ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಸಾಂಪ್ರದಾಯಿಕ ಜಾತಕ ಮುದ್ರಿಸಿ.",
"getApp": "ಆ್ಯಪ್ ಪಡೆಯಿರಿ · ₹10",
"printInApp": "ಆ್ಯಪ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಿ / PDF · ₹10",
"previewWm": "ಮಾದರಿ · ಶುಭ ಜಾತಕ ಆ್ಯಪ್",
"heroTitle": "ನಿಮ್ಮ ಜಾತಕ, ಸಾಂಪ್ರದಾಯಿಕ ರೀತಿಯಲ್ಲಿ",
"heroSub": "ನಿಖರ ಜಾತಕ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ದೈನಂದಿನ ಪಂಚಾಂಗ — ಉಚಿತ, ಕನ್ನಡ ಸೇರಿ 6 ಭಾಷೆಗಳಲ್ಲಿ.",
"todayLbl": "ಇಂದು",
"seeFull": "ಪೂರ್ಣ ಪಂಚಾಂಗ ›",
"panchTitle": "ದೈನಂದಿನ ಪಂಚಾಂಗ",
"panchSub": "ನಿಮ್ಮ ಊರಿಗೆ ತಿಥಿ, ನಕ್ಷತ್ರ, ಯೋಗ, ಕರಣ ಮತ್ತು ಶುಭ–ಅಶುಭ ಸಮಯಗಳು.",
"panchPlace": "ಊರು",
"panchDate": "ದಿನಾಂಕ",
"today": "ಇಂದು",
"till": "ವರೆಗೆ",
"then": "ನಂತರ",
"rahuKalam": "ರಾಹು ಕಾಲ",
"yamagandam": "ಯಮಗಂಡ",
"kuligai": "ಗುಳಿಕ ಕಾಲ",
"abhijit": "ಅಭಿಜಿತ್ ಮುಹೂರ್ತ",
"avoid": "ಶುಭ ಕಾರ್ಯಗಳಿಗೆ ಬೇಡ",
"goodTime": "ಶುಭ ಸಮಯ",
"nextDay": "ಮರುದಿನ",
"moonSignToday": "ಚಂದ್ರ",
"sunSignToday": "ಸೂರ್ಯ",
"printPdf": "ಮುದ್ರಿಸಿ / PDF",
"jathagamHint": "ನಿಮ್ಮ ಸಂಪ್ರದಾಯದ ಶೈಲಿಯಲ್ಲಿ ಜಾತಕ ಪತ್ರ — ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ.",
"matchPrintHint": "ಸಾಂಪ್ರದಾಯಿಕ ಹೊಂದಾಣಿಕೆ ವರದಿ — ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ.",
"popular": "ಪ್ರಮುಖ ನಗರಗಳು",
"fromMap": "ಇನ್ನಷ್ಟು ಸ್ಥಳಗಳು",
"placeSel": "ಆಯ್ಕೆ",
"placeAuto": "ಬಳಸುತ್ತಿರುವುದು",
"typeMore": "ಇನ್ನಷ್ಟು ಊರುಗಳಿಗಾಗಿ ಟೈಪ್ ಮಾಡುತ್ತಿರಿ",
"noMatch": "ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಕಾಗುಣಿತ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಕೆಳಗೆ ಅಕ್ಷಾಂಶ, ರೇಖಾಂಶ ನೀಡಿ.",
"fbTitle": "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ",
"fbSub": "ತಪ್ಪು ಫಲಿತಾಂಶ, ಇಲ್ಲದ ಊರು ಅಥವಾ ಹೊಸ ಆಲೋಚನೆ? ನಿಮ್ಮ ಸಂದೇಶ ನೇರವಾಗಿ ತಯಾರಕರಿಗೆ ತಲುಪುತ್ತದೆ.",
"fbRate": "ಶುಭ ಜಾತಕ ಎಷ್ಟು ಉಪಯುಕ್ತವಾಗಿತ್ತು?",
"fbType": "ವಿಷಯ",
"fbMsg": "ನಿಮ್ಮ ಸಂದೇಶ",
"fbName": "ಹೆಸರು (ಐಚ್ಛಿಕ)",
"fbContact": "ಉತ್ತರ ಬೇಕಿದ್ದರೆ ಫೋನ್ ಅಥವಾ ಇಮೇಲ್ (ಐಚ್ಛಿಕ)",
"fbSend": "ಕಳುಹಿಸಿ",
"fbSending": "ಕಳುಹಿಸುತ್ತಿದೆ…",
"fbThanks": "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ನಮಗೆ ತಲುಪಿದೆ.",
"fbFail": "ಈಗ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
"fbNeedMsg": "ದಯವಿಟ್ಟು ಒಂದು ಚಿಕ್ಕ ಸಂದೇಶ ಬರೆಯಿರಿ.",
"fbTypes": [
"ಸಲಹೆ",
"ತಪ್ಪು ಫಲಿತಾಂಶ",
"ಊರು ಇಲ್ಲ",
"ಮೆಚ್ಚುಗೆ",
"ಇತರೆ"
],
"lFeedback": "ಅಭಿಪ್ರಾಯ",
"sheetMatchTitle": "ವಿವಾಹ ಹೊಂದಾಣಿಕೆ",
"sheetGroom": "ವರ",
"sheetBride": "ವಧು",
"sheetScore": "ಹೊಂದಾಣಿಕೆ",
"sheetDosha": "ದೋಷ ಸಾಮ್ಯ",
"waSite": "ಕುಟುಂಬದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ",
"waHoro": "ಶುಭ ಜಾತಕದಲ್ಲಿ ನನ್ನ ಜಾತಕ — {name}ರಾಶಿ: {rasi}, ನಕ್ಷತ್ರ: {star}, ಲಗ್ನ: {lagna}. ನಿಮ್ಮ ಜಾತಕವನ್ನು ಉಚಿತವಾಗಿ ನೋಡಿ:",
"waMatch": "ಶುಭ ಜಾತಕದಲ್ಲಿ ಹೊಂದಾಣಿಕೆ: {score} — {verdict}. ನಿಮ್ಮ ಹೊಂದಾಣಿಕೆಯನ್ನು ಉಚಿತವಾಗಿ ನೋಡಿ:",
"waSiteMsg": "ಉಚಿತ ಜಾತಕ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ದೈನಂದಿನ ಪಂಚಾಂಗ — ಕನ್ನಡ, ತಮಿಳು, ತೆಲುಗು, ಮಲಯಾಳಂ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ. ಶುಭ ಜಾತಕ:",
"visitsLbl": "ಭೇಟಿಗಳು",
"lGuide": "ಮಾರ್ಗದರ್ಶಿ",
"lAbout": "ನಮ್ಮ ಬಗ್ಗೆ",
"lPrivacy": "ಗೌಪ್ಯತೆ",
"lTerms": "ನಿಯಮಗಳು",
"adLabel": "ಜಾಹೀರಾತು",
"jathagamBtn": "ಸಾಂಪ್ರದಾಯಿಕ ಜಾತಕ",
"father": "ತಂದೆಯ ಹೆಸರು",
"mother": "ತಾಯಿಯ ಹೆಸರು",
"gothram": "ಗೋತ್ರ (ಐಚ್ಛಿಕ)",
"printNow": "ಮುದ್ರಿಸಿ",
"close": "ಮುಚ್ಚಿ",
"tamilDate": "ತಮಿಳು ದಿನಾಂಕ",
"starLord": "ನಕ್ಷತ್ರಾಧಿಪತಿ",
"sunrise": "ಸೂರ್ಯೋದಯ",
"sunset": "ಸೂರ್ಯಾಸ್ತ",
"nazhigai": "ಜನನ ಘಟಿ",
"beforeSunriseNote": "ಸೂರ್ಯೋದಯಕ್ಕೆ ಮುನ್ನ ಜನನ, ಆದ್ದರಿಂದ ಪಂಚಾಂಗ ದಿನ ಹಿಂದಿನ ದಿನಾಂಕದ್ದು.",
"varusham": "ವರ್ಷ",
"transits": "ಪ್ರಸ್ತುತ ಗೋಚಾರ",
"transitSub": "ಇಂದಿನ ಗ್ರಹ ಸ್ಥಿತಿ, ನಿಮ್ಮ ಚಂದ್ರ ರಾಶಿಯಿಂದ ({r}) ಎಣಿಸಿ.",
"fromMoonH": "ಚಂದ್ರನಿಂದ",
"fromLagnaH": "ಲಗ್ನದಿಂದ",
"sadeSati": "ಸಾಡೇಸಾತಿ (ಏಳೂವರೆ ಶನಿ)",
"sadePart": [
"",
"ಮೊದಲ ಹಂತ",
"ಎರಡನೇ ಹಂತ (ಜನ್ಮ ಶನಿ)",
"ಮೂರನೇ ಹಂತ"
],
"ashtama": "ಅಷ್ಟಮ ಶನಿ",
"ardhashtama": "ಅರ್ಧಾಷ್ಟಮ ಶನಿ",
"kandaka": "ಕಂಟಕ ಶನಿ",
"saturnClear": "ಚಂದ್ರ ರಾಶಿಯಿಂದ ಸಾಡೇಸಾತಿ, ಅಷ್ಟಮ, ಅರ್ಧಾಷ್ಟಮ ಅಥವಾ ಕಂಟಕ ಶನಿ ಇಲ್ಲ.",
"guruGood": "ಗುರು ಚಂದ್ರ ರಾಶಿಯಿಂದ ಶುಭ ಸ್ಥಾನದಲ್ಲಿ (2, 5, 7, 9, 11) ಸಂಚರಿಸುತ್ತಿದ್ದಾರೆ.",
"guruNeutral": "ಈ ಅವಧಿಯಲ್ಲಿ ಗುರು ಗೋಚಾರ ಅಷ್ಟು ಅನುಕೂಲವಾಗಿಲ್ಲ.",
"share": "ಹಂಚಿಕೆ ಲಿಂಕ್ ನಕಲಿಸಿ",
"copied": "ಲಿಂಕ್ ನಕಲಾಯಿತು",
"nodeType": "ರಾಹು / ಕೇತು",
"nodeMean": "ಸರಾಸರಿ (Mean)",
"nodeTrue": "ಸ್ಪಷ್ಟ (True)",
"rulesNote": "ನಿಯಮಗಳು ಸಾಮಾನ್ಯ ದಕ್ಷಿಣ ಭಾರತೀಯ (ತಿರುಕ್ಕಣಿತ) ಪದ್ಧತಿಯಂತೆ: ವಧುವಿನ ನಕ್ಷತ್ರದಿಂದ ವರನ ನಕ್ಷತ್ರದವರೆಗೆ ಎಣಿಕೆ; ರಜ್ಜು ಮತ್ತು ವೇಧ ನಿರ್ಣಾಯಕ. ಕೆಲವು ನಿಯಮಗಳಲ್ಲಿ ಜ್ಯೋತಿಷಿಗಳಲ್ಲಿ ಭಿನ್ನಾಭಿಪ್ರಾಯವಿದೆ.",
"langName": "ಕನ್ನಡ",
"langLabel": "ಭಾಷೆ",
"tradLabel": "ಸಂಪ್ರದಾಯ",
"tr_ta": "ತಮಿಳು",
"tr_ml": "ಕೇರಳ",
"tr_te": "ತೆಲುಗು",
"tr_kn": "ಕನ್ನಡ",
"tr_hi": "ಉತ್ತರ ಭಾರತ",
"chartStyle": "ಕುಂಡಲಿ ಶೈಲಿ",
"southStyle": "ದಕ್ಷಿಣ ಭಾರತ",
"northStyle": "ಉತ್ತರ ಭಾರತ",
"cal_ta": "ತಮಿಳು ದಿನಾಂಕ",
"cal_ml": "ಮಲಯಾಳಂ ದಿನಾಂಕ",
"cal_te": "ತೆಲುಗು ಪಂಚಾಂಗ",
"cal_kn": "ಕನ್ನಡ ಪಂಚಾಂಗ",
"cal_hi": "ಹಿಂದೂ ಪಂಚಾಂಗ",
"lunarMonths": [
"ಚೈತ್ರ",
"ವೈಶಾಖ",
"ಜ್ಯೇಷ್ಠ",
"ಆಷಾಢ",
"ಶ್ರಾವಣ",
"ಭಾದ್ರಪದ",
"ಆಶ್ವಯುಜ",
"ಕಾರ್ತಿಕ",
"ಮಾರ್ಗಶಿರ",
"ಪುಷ್ಯ",
"ಮಾಘ",
"ಫಾಲ್ಗುಣ"
],
"adhika": "ಅಧಿಕ",
"samvFmt": "{name} ನಾಮ ಸಂವತ್ಸರ",
"shakaFmt": "ಶಾಲಿವಾಹನ ಶಕೆ {n}",
"vikramFmt": "ವಿಕ್ರಮ ಸಂವತ್ {n}",
"kollamFmt": "ಕೊಲ್ಲಂ ವರ್ಷ {n}",
"pakShort": [
"ಶುಕ್ಲ",
"ಕೃಷ್ಣ"
],
"poruthamTab": "10 ಕೂಟಗಳು",
"gunaTab": "36 ಗುಣಗಳು (ಅಷ್ಟಕೂಟ)",
"k_varna": "ವರ್ಣ",
"k_vashya": "ವಶ್ಯ",
"k_tara": "ತಾರಾ",
"k_yoni": "ಯೋನಿ",
"k_maitri": "ಗ್ರಹ ಮೈತ್ರಿ",
"k_gana": "ಗಣ",
"k_bhakoot": "ಭಕೂಟ (ರಾಶಿ)",
"k_nadi": "ನಾಡಿ",
"mk_varna": "ಆಧ್ಯಾತ್ಮಿಕ, ವೃತ್ತಿ ಹೊಂದಾಣಿಕೆ",
"mk_vashya": "ಪರಸ್ಪರ ಆಕರ್ಷಣೆ",
"mk_tara": "ಆರೋಗ್ಯ, ಅದೃಷ್ಟ",
"mk_yoni": "ದೈಹಿಕ ಹೊಂದಾಣಿಕೆ",
"mk_maitri": "ಮಾನಸಿಕ ಹೊಂದಾಣಿಕೆ, ಸ್ನೇಹ",
"mk_gana": "ಸ್ವಭಾವ",
"mk_bhakoot": "ಕುಟುಂಬ ಕ್ಷೇಮ, ಸಂಪತ್ತು, ಪ್ರೀತಿ",
"mk_nadi": "ಆರೋಗ್ಯ, ಸಂತಾನ (ಅತ್ಯಂತ ಮುಖ್ಯ)",
"points": "ಗುಣಗಳು",
"gunaOutOf": "36 ರಲ್ಲಿ",
"gunaScore": "ಗುಣ ಮೇಳನ",
"gvd_excellent": "ಎಂಟೂ ಕೂಟಗಳಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ.",
"gvd_good": "36 ಗುಣ ಪದ್ಧತಿಯಲ್ಲಿ ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ.",
"gvd_average": "ಸ್ವೀಕಾರಾರ್ಹ (18 ಅಥವಾ ಹೆಚ್ಚು), ಆದರೆ ನಿರ್ಧಾರಕ್ಕೆ ಮುನ್ನ ಪೂರ್ಣ ಜಾತಕ ನೋಡಿ.",
"gvd_notRecommended": "18 ಕ್ಕಿಂತ ಕಡಿಮೆ ಗುಣಗಳು; ವಿವರವಾದ ಜಾತಕ ಪರಿಶೀಲನೆಯಿಲ್ಲದೆ ಸಂಪ್ರದಾಯ ಇದನ್ನು ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ.",
"nadiDosha": "ನಾಡಿ ದೋಷ",
"nadiDoshaNote": "ಇಬ್ಬರದೂ ಒಂದೇ ನಾಡಿ; ಸಂಪ್ರದಾಯದಲ್ಲಿ ಇದು ಗಂಭೀರ ದೋಷ.",
"bhakootDosha": "ಭಕೂಟ ದೋಷ",
"doshaCancelledGen": "ಇದೆ, ಆದರೆ ಸಾಂಪ್ರದಾಯಿಕ ವಿನಾಯಿತಿಯಿಂದ ಪರಿಹಾರ",
"varnaN": [
"",
"ಶೂದ್ರ",
"ವೈಶ್ಯ",
"ಕ್ಷತ್ರಿಯ",
"ಬ್ರಾಹ್ಮಣ"
],
"vashyaN": [
"ಚತುಷ್ಪಾದ",
"ಮಾನವ",
"ಜಲಚರ",
"ವನಚರ",
"ಕೀಟ"
],
"nadiN": [
"ಆದಿ",
"ಮಧ್ಯ",
"ಅಂತ್ಯ"
],
"gunaRules": "ಅಷ್ಟಕೂಟ (ಗುಣ ಮೇಳನ): 8 ಕೂಟಗಳು, 36 ಗುಣಗಳು. 18 ಅಥವಾ ಹೆಚ್ಚು ಸ್ವೀಕಾರಾರ್ಹ; ನಾಡಿ ಮತ್ತು ಭಕೂಟ ದೋಷಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಲಾಗುತ್ತದೆ. ಕೆಲವು ಅಂಶಗಳಲ್ಲಿ ಸಂಪ್ರದಾಯಗಳ ನಡುವೆ ಭಿನ್ನತೆ ಇದೆ.",
"papaTitle": "ಪಾಪ ಸಾಮ್ಯ (ಕೇರಳ)",
"papaPts": "{n} ಪಾಪ ಅಂಕಗಳು",
"papaOk": "ಸಮ — ವಧುವಿನ ಪಾಪ ಅಂಕಗಳು ವರನಿಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ.",
"papaBad": "ಸಮವಲ್ಲ — ವಧುವಿಗೆ ವರನಿಗಿಂತ ಹೆಚ್ಚು ಪಾಪ ಅಂಕಗಳಿವೆ.",
"papaRule": "ಲಗ್ನ, ಚಂದ್ರ ಮತ್ತು ಶುಕ್ರನಿಂದ 1, 2, 4, 7, 8, 12ನೇ ಭಾವಗಳಲ್ಲಿ ರವಿ, ಕುಜ, ಶನಿ, ರಾಹು; ಪ್ರತಿಯೊಂದಕ್ಕೂ ಒಂದು ಅಂಕ.",
"settingsT": "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
"tradHint": "ನಿಮ್ಮ ಸಂಪ್ರದಾಯದಂತೆ ಪಂಚಾಂಗ, ಕುಂಡಲಿ ಶೈಲಿ, ಕುಜ ದೋಷ ನಿಯಮ, ಹೊಂದಾಣಿಕೆ ವಿಧಾನ ಮತ್ತು ಮುದ್ರಣ ವಿನ್ಯಾಸ ಬದಲಾಗುತ್ತವೆ.",
"shakaShort": "ಶಕ",
"aiAbout": "AI ಫಲಾಫಲ (ಐಚ್ಛಿಕ)",
"trySample": "ಮಾದರಿ ನೋಡಿ",
"recentT": "ಇತ್ತೀಚಿನವು",
"clearT": "ಅಳಿಸಿ",
"aiReport": "ಈ ಫಲಾಫಲವನ್ನು ವರದಿ ಮಾಡಿ",
"aiNote2": "AI (Google Gemini) ಬರೆದದ್ದು. ಏನಾದರೂ ತಪ್ಪು ಅಥವಾ ಆಕ್ಷೇಪಾರ್ಹವಾಗಿದ್ದರೆ:",
"lNaks": "27 ನಕ್ಷತ್ರಗಳು",
"shareImg": "ಕುಂಡಲಿ ಚಿತ್ರ",
"imgReady": "ಚಿತ್ರ ಉಳಿಸಲಾಗಿದೆ — WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
"famT": "ಕುಟುಂಬ",
"famSave": "ಕುಟುಂಬಕ್ಕೆ ಉಳಿಸಿ",
"famSaved": "ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗಿದೆ",
"famDel": "{name} — ಕುಟುಂಬದಿಂದ ತೆಗೆಯಬೇಕೆ?",
"famName": "ಮೊದಲು ಹೆಸರು ನಮೂದಿಸಿ",
"lCal": "ಹಬ್ಬಗಳ ಕ್ಯಾಲೆಂಡರ್",
"lBaby": "ಮಗುವಿನ ಹೆಸರು",
"lRasi": "12 ರಾಶಿಗಳು",
"lPanchCity": "ನಗರವಾರು ಪಂಚಾಂಗ",
"lHow": "ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ",
"lTemples": "Temple guide (English)",
"lPari": "ಪರಿಹಾರ (English)",
"pariLink": "ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು (English)",
"pariDasa": "{p} ದಶೆಯ ಪರಿಹಾರ (English)",
"exH": "ಶುಭ ಜಾತಕದಲ್ಲಿ ಇನ್ನಷ್ಟು",
"exShort": "ಇನ್ನಷ್ಟು",
"exPanch": "ಇಂದಿನ ತಿಥಿ, ನಕ್ಷತ್ರ, ರಾಹುಕಾಲ",
"exCal": "ಏಕಾದಶಿ, ಪ್ರದೋಷ, ಅಮಾವಾಸ್ಯೆ, ಹಬ್ಬಗಳು",
"exNaks": "ಸ್ವಭಾವ, ಹೊಂದುವ ನಕ್ಷತ್ರಗಳು, ಹೊಂದಾಣಿಕೆ",
"exRasi": "ಅಧಿಪತಿ, ನಕ್ಷತ್ರಗಳು, ಈ ತಿಂಗಳ ಗೋಚಾರ",
"exBaby": "ಪ್ರತಿ ನಕ್ಷತ್ರ ಪಾದಕ್ಕೆ ಹೆಸರಿನ ಅಕ್ಷರ",
"exHow": "ವಿಧಾನ ಮತ್ತು ನಿಖರತೆ",
"tabHome": "ಮುಖಪುಟ",
"navMatch": "ಹೊಂದಾಣಿಕೆ",
"navCal": "ಕ್ಯಾಲೆಂಡರ್",
"navTemples": "ದೇವಾಲಯಗಳು",
"navFest": "ಹಬ್ಬಗಳು",
"navNaks": "ನಕ್ಷತ್ರಗಳು",
"navRasi": "ರಾಶಿಗಳು",
"navBaby": "ಹೆಸರುಗಳು",
"qHoro": "ಜಾತಕ ತಯಾರಿಸಿ",
"qHoroS": "ಜಾತಕ ಚಕ್ರ, ದಶೆ, ದೋಷಗಳು, ಸಾಂಪ್ರದಾಯಿಕ ಮುದ್ರಣ",
"qMatch": "ಮದುವೆ ಹೊಂದಾಣಿಕೆ",
"qMatchS": "10 ಹೊಂದಾಣಿಕೆ, 36 ಗುಣ",
"qPanch": "ಇಂದಿನ ಪಂಚಾಂಗ",
"qPanchS": "ಯಾವುದೇ ಊರಿಗೆ ರಾಹುಕಾಲ, ತಿಥಿ, ನಕ್ಷತ್ರ",
"upcH": "ಮುಂಬರುವ ಪವಿತ್ರ ದಿನಗಳು",
"upcMore": "ಪೂರ್ಣ ಕ್ಯಾಲೆಂಡರ್ →",
"upcToday": "ಇಂದು",
"upcTom": "ನಾಳೆ",
"upcIn": "{n} ದಿನಗಳಲ್ಲಿ",
"navVastu": "ವಾಸ್ತು",
"moonrise": "ಚಂದ್ರೋದಯ",
"moonset": "ಚಂದ್ರಾಸ್ತ",
"sunRS": "ಸೂರ್ಯೋದಯ · ಸೂರ್ಯಾಸ್ತ",
"moonRS": "ಚಂದ್ರೋದಯ · ಚಂದ್ರಾಸ್ತ",
"noMoonEv": "ಇಂದು ಇಲ್ಲ",
"weatherL": "{p} ಹವಾಮಾನ ↗",
"lookT": "ನೋಟ",
"modeL": "ಹಗಲು / ರಾತ್ರಿ",
"palL": "ಆ್ಯಪ್ ಬಣ್ಣ",
"soolam": "ವಾರ ಶೂಲ (ತಪ್ಪಿಸಬೇಕಾದ ದಿಕ್ಕು)",
"dirs4": [
"ಪೂರ್ವ",
"ದಕ್ಷಿಣ",
"ಪಶ್ಚಿಮ",
"ಉತ್ತರ"
],
"soolamPari": [
"",
"",
"",
""
],
"nextL": "ಮುಂದೆ",
"nextMatchS": "ವಧೂವರರ 10 ಹೊಂದಾಣಿಕೆ ನೋಡಿ",
"bnHoro": "ಜಾತಕ",
"todT": "ಇಂದಿನ ದೇವಾಲಯ",
"todS": "{day} — {graha} ದಿನ. ನವಗ್ರಹ ದೇವಾಲಯ:",
"years60": [
"ಪ್ರಭವ",
"ವಿಭವ",
"ಶುಕ್ಲ",
"ಪ್ರಮೋದೂತ",
"ಪ್ರಜೋತ್ಪತ್ತಿ",
"ಆಂಗೀರಸ",
"ಶ್ರೀಮುಖ",
"ಭಾವ",
"ಯುವ",
"ಧಾತೃ",
"ಈಶ್ವರ",
"ಬಹುಧಾನ್ಯ",
"ಪ್ರಮಾಥಿ",
"ವಿಕ್ರಮ",
"ವೃಷ",
"ಚಿತ್ರಭಾನು",
"ಸ್ವಭಾನು",
"ತಾರಣ",
"ಪಾರ್ಥಿವ",
"ವ್ಯಯ",
"ಸರ್ವಜಿತ್",
"ಸರ್ವಧಾರಿ",
"ವಿರೋಧಿ",
"ವಿಕೃತಿ",
"ಖರ",
"ನಂದನ",
"ವಿಜಯ",
"ಜಯ",
"ಮನ್ಮಥ",
"ದುರ್ಮುಖಿ",
"ಹೇವಿಲಂಬಿ",
"ವಿಲಂಬಿ",
"ವಿಕಾರಿ",
"ಶಾರ್ವರಿ",
"ಪ್ಲವ",
"ಶುಭಕೃತ್",
"ಶೋಭಕೃತ್",
"ಕ್ರೋಧಿ",
"ವಿಶ್ವಾವಸು",
"ಪರಾಭವ",
"ಪ್ಲವಂಗ",
"ಕೀಲಕ",
"ಸೌಮ್ಯ",
"ಸಾಧಾರಣ",
"ವಿರೋಧಿಕೃತ್",
"ಪರಿಧಾವಿ",
"ಪ್ರಮಾದೀಚ",
"ಆನಂದ",
"ರಾಕ್ಷಸ",
"ನಲ",
"ಪಿಂಗಲ",
"ಕಾಲಯುಕ್ತಿ",
"ಸಿದ್ಧಾರ್ಥಿ",
"ರೌದ್ರಿ",
"ದುರ್ಮತಿ",
"ದುಂದುಭಿ",
"ರುಧಿರೋದ್ಗಾರಿ",
"ರಕ್ತಾಕ್ಷಿ",
"ಕ್ರೋಧನ",
"ಅಕ್ಷಯ"
],
"yogas": [
"ವಿಷ್ಕಂಭ",
"ಪ್ರೀತಿ",
"ಆಯುಷ್ಮಾನ್",
"ಸೌಭಾಗ್ಯ",
"ಶೋಭನ",
"ಅತಿಗಂಡ",
"ಸುಕರ್ಮಾ",
"ಧೃತಿ",
"ಶೂಲ",
"ಗಂಡ",
"ವೃದ್ಧಿ",
"ಧ್ರುವ",
"ವ್ಯಾಘಾತ",
"ಹರ್ಷಣ",
"ವಜ್ರ",
"ಸಿದ್ಧಿ",
"ವ್ಯತೀಪಾತ",
"ವರೀಯಾನ್",
"ಪರಿಘ",
"ಶಿವ",
"ಸಿದ್ಧ",
"ಸಾಧ್ಯ",
"ಶುಭ",
"ಶುಕ್ಲ",
"ಬ್ರಹ್ಮ",
"ಇನ್ದ್ರ",
"ವೈಧೃತಿ"
],
"karanas": [
"ಬವ",
"ಬಾಲವ",
"ಕೌಲವ",
"ತೈತಿಲ",
"ಗರ",
"ವಣಿಜ",
"ವಿಷ್ಟಿ",
"ಶಕುನಿ",
"ಚತುಷ್ಪಾದ",
"ನಾಗ",
"ಕಿಂಸ್ತುಘ್ನ"
],
"months": [
"ಚಿತ್ತಿರೈ",
"ವೈಕಾಸಿ",
"ಆನಿ",
"ಆಡಿ",
"ಆವಣಿ",
"ಪುರಟ್ಟಾಸಿ",
"ಐಪ್ಪಸಿ",
"ಕಾರ್ತ್ತಿಕೈ",
"ಮಾರ್ಗಳಿ",
"ತೈ",
"ಮಾಸಿ",
"ಪಂಗುನಿ"
],
"malMonths": [
"ಮೇಡಂ",
"ಇಡವಂ",
"ಮಿಥುನಂ",
"ಕರ್ಕ್ಕಿಡಕಂ",
"ಚಿಂಗಂ",
"ಕನ್ನಿ",
"ತುಲಾಂ",
"ವೃಶ್ಚಿಕಂ",
"ಧನು",
"ಮಕರಂ",
"ಕುಂಭಂ",
"ಮೀನಂ"
],
"rasisEn": [
"Aries",
"Taurus",
"Gemini",
"Cancer",
"Leo",
"Virgo",
"Libra",
"Scorpio",
"Sagittarius",
"Capricorn",
"Aquarius",
"Pisces"
],
"sloka": "ಜನನೀ ಜನ್ಮಸೌಖ್ಯಾನಾಂ ವರ್ಧನೀ ಕುಲಸಂಪದಾಮ್ ।<br>ಪದವೀ ಪೂರ್ವಪುಣ್ಯಾನಾಂ ಲಿಖ್ಯತೇ ಜನ್ಮಪತ್ರಿಕಾ ॥"
},
"ml": {
"appName": "ശുഭ ജാതകം",
"tagline": "നിങ്ങളുടെ ഭാഷയിൽ ജാതകം, പൊരുത്തം, പഞ്ചാംഗം",
"tabHoro": "ജാതകം",
"tabMatch": "വിവാഹപ്പൊരുത്തം",
"tabPanch": "പഞ്ചാംഗം",
"horoTitle": "ജനന ജാതകം",
"horoSub": "ജനന വിവരങ്ങൾ നൽകുക. ലാഹിരി അയനാംശം; ചക്രശൈലിയും പഞ്ചാംഗവും നിങ്ങളുടെ സമ്പ്രദായപ്രകാരം.",
"matchTitle": "വിവാഹപ്പൊരുത്തം",
"matchSub": "വരന്റെയും വധുവിന്റെയും ജനന വിവരങ്ങൾ നൽകുക. 10 പൊരുത്തവും പാപസാമ്യവും, 36 ഗുണ മേളനവും കാണാം.",
"makeChart": "ജാതകം കാണുക",
"doMatch": "പൊരുത്തം നോക്കുക",
"name": "പേര്",
"gender": "ലിംഗം",
"male": "പുരുഷൻ",
"female": "സ്ത്രീ",
"dob": "ജനന തീയതി",
"tob": "ജനന സമയം",
"pob": "ജനന സ്ഥലം",
"placeHint": "സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്ത് പട്ടികയിൽനിന്ന് തിരഞ്ഞെടുക്കുക",
"advanced": "അക്ഷാംശം, രേഖാംശം, സമയമേഖല",
"lat": "അക്ഷാംശം",
"lon": "രേഖാംശം",
"tz": "UTC വ്യത്യാസം (ഉദാ. +05:30)",
"boy": "വരൻ",
"girl": "വധു",
"searching": "തിരയുന്നു…",
"noPlace": "സ്ഥലം കണ്ടെത്തിയില്ല — താഴെ അക്ഷാംശം/രേഖാംശം നൽകുക.",
"pickPlace": "ദയവായി പട്ടികയിൽനിന്ന് സ്ഥലം തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ അക്ഷാംശം നൽകുക.",
"fillAll": "ദയവായി തീയതി, സമയം, സ്ഥലം എന്നിവ നൽകുക.",
"footer": "ഗണനം: ലാഹിരി അയനാംശം, ശരാശരി രാഹു/കേതു, രാശി ഭാവ രീതി, വിംശോത്തരി ദശ. ജ്യോതിഷം ഒരു പാരമ്പര്യ വിശ്വാസമാണ്; വൈദ്യ, നിയമ, സാമ്പത്തിക തീരുമാനങ്ങൾക്ക് ഇതിനെ മാത്രം ആശ്രയിക്കരുത്.",
"aiSettings": "AI ഫല ക്രമീകരണങ്ങൾ",
"aiSettingsSub": "ഫലം Google Gemini നിങ്ങളുടെ സ്വന്തം API key ഉപയോഗിച്ച് എഴുതുന്നു. Key നിങ്ങളുടെ ബ്രൗസറിൽനിന്ന് നേരിട്ട് Google-ലേക്ക് മാത്രം പോകുന്നു.",
"apiKey": "Gemini API key",
"getKey": "Google AI Studio-യിൽനിന്ന് സൗജന്യ key നേടുക ↗",
"model": "മോഡൽ",
"remember": "ഈ ബ്രൗസറിൽ key ഓർമ്മിക്കുക",
"save": "സംരക്ഷിക്കുക",
"cancel": "റദ്ദാക്കുക",
"clearKey": "Key നീക്കുക",
"summary": "പ്രധാന വിവരങ്ങൾ",
"lagna": "ലഗ്നം",
"rasi": "കൂറ് (ചന്ദ്രരാശി)",
"star": "നക്ഷത്രം",
"tamilMonth": "തമിഴ് മാസം",
"tithi": "തിഥി",
"yoga": "യോഗം",
"karana": "കരണം",
"weekday": "ആഴ്ച",
"ayan": "അയനാംശം",
"rasiChart": "രാശിചക്രം",
"navChart": "നവാംശചക്രം",
"planets": "ഗ്രഹനില",
"planet": "ഗ്രഹം",
"sign": "രാശി",
"degree": "ഡിഗ്രി",
"house": "ഭാവം",
"starPada": "നക്ഷത്രം · പാദം",
"navamsa": "നവാംശം",
"status": "നില",
"exalted": "ഉച്ചം",
"debilitated": "നീചം",
"own": "സ്വക്ഷേത്രം",
"retro": "വക്രം",
"combust": "മൗഢ്യം",
"dasa": "വിംശോത്തരി ദശ",
"dasaBal": "ജനന സമയത്തെ ദശാശിഷ്ടം",
"mahadasa": "മഹാദശ",
"from": "ആരംഭം",
"to": "അവസാനം",
"current": "നടപ്പ്",
"bhuktis": "നടപ്പ് ദശയിലെ അപഹാരങ്ങൾ",
"bhukti": "അപഹാരം",
"doshas": "ദോഷ പരിശോധന",
"chevvai": "ചൊവ്വാദോഷം",
"rahuKetu": "രാഹു–കേതു (സർപ്പ) ദോഷം",
"kalaSarpa": "കാലസർപ്പ യോഗം",
"present": "ഉണ്ട്",
"absent": "ഇല്ല",
"cancelled": "ഉണ്ട്, പക്ഷേ പരിഹൃതം",
"chevDet": "{ref} {h}-ാം ഭാവത്തിൽ ചൊവ്വ.",
"chevNone": "ലഗ്നം അല്ലെങ്കിൽ ചന്ദ്രനിൽനിന്ന് {houses} ഭാവങ്ങളിൽ ചൊവ്വ ഇല്ല.",
"chevCancel": " ചൊവ്വ നിൽക്കുന്ന രാശി കാരണം ദോഷം പരിഹൃതമാണ്.",
"fromLagna": "ലഗ്നത്തിൽനിന്ന്",
"fromMoon": "ചന്ദ്രനിൽനിന്ന്",
"rkDet": "രാഹു {r}-ാം ഭാവത്തിൽ, കേതു {k}-ാം ഭാവത്തിൽ.",
"rkRule": "ലഗ്നത്തിൽനിന്ന് 1, 2, 7, 8 ഭാവങ്ങളിൽ രാഹുവോ കേതുവോ ഉണ്ടെങ്കിൽ കണക്കാക്കുന്നു.",
"ksDet": "ഏഴു ഗ്രഹങ്ങളും രാഹു–കേതു അച്ചുതണ്ടിന്റെ ഒരേ വശത്താണ്.",
"ksNone": "ഗ്രഹങ്ങൾ രാഹു–കേതു അച്ചുതണ്ടിന്റെ ഇരുവശത്തുമുണ്ട്.",
"aiTitle": "ജ്യോതിഷിയുടെ ഫലം",
"aiBtn": "എന്റെ ഫലം എഴുതുക",
"aiMatchBtn": "പൊരുത്ത വിശകലനം എഴുതുക",
"aiNeedKey": "എഴുതിയ ഫലത്തിന് ക്രമീകരണങ്ങളിൽ (ഗിയർ ഐക്കൺ) Gemini API key ചേർക്കുക.",
"aiWorking": "എഴുതുന്നു…",
"aiRetry": "വീണ്ടും ശ്രമിക്കുക",
"print": "പ്രിന്റ് / PDF",
"years": "വർഷം",
"yrs": "വ",
"mos": "മാ",
"matchScore": "പൊരുത്തം",
"outOf": "10-ൽ",
"poruthams": "10 പൊരുത്തങ്ങൾ",
"porutham": "പൊരുത്തം",
"result": "ഫലം",
"meaning": "സൂചിപ്പിക്കുന്നത്",
"good": "ഉത്തമം",
"medium": "മധ്യമം",
"bad": "പൊരുത്തമില്ല",
"v_excellent": "ഉത്തമ പൊരുത്തം",
"v_good": "നല്ല പൊരുത്തം",
"v_average": "സാധാരണ പൊരുത്തം",
"v_weak": "കുറഞ്ഞ പൊരുത്തം",
"v_notRecommended": "പാരമ്പര്യപ്രകാരം ശുപാർശ ചെയ്യുന്നില്ല",
"vd_excellent": "രജ്ജുവും വേധവും ഉൾപ്പെടെ മിക്ക പൊരുത്തങ്ങളും ഉണ്ട്.",
"vd_good": "സ്വീകാര്യമായ പൊരുത്തം; രജ്ജുവും വേധവും ശരിയാണ്.",
"vd_average": "ചില പൊരുത്തങ്ങൾ കുറവാണ്; തീരുമാനത്തിനു മുൻപ് മുഴുവൻ ജാതകവും നോക്കുക.",
"vd_weak": "വളരെ കുറച്ച് പൊരുത്തങ്ങളേ ഉള്ളൂ.",
"vd_notRecommended": "രജ്ജുവോ വേധമോ ചേരുന്നില്ല. ആകെ എണ്ണം എത്രയായാലും പാരമ്പര്യം ഇതിനെ ഗുരുതര ദോഷമായി കാണുന്നു.",
"doshaCompat": "ദോഷസാമ്യം",
"balanced": "സമം",
"unbalanced": "സമമല്ല",
"chevBoth": "ചൊവ്വാദോഷം",
"rkBoth": "രാഹു–കേതു ദോഷം",
"yes": "ഉണ്ട്",
"no": "ഇല്ല",
"compatNote": "ഇരുവർക്കും ഒരേ ദോഷം ഉണ്ടാകുന്നതോ ഇരുവർക്കും ഇല്ലാത്തതോ നല്ലതെന്ന് പാരമ്പര്യം പറയുന്നു.",
"bothCharts": "ഇരുവരുടെയും ജാതകം",
"p_dinam": "ദിനപ്പൊരുത്തം",
"p_ganam": "ഗണപ്പൊരുത്തം",
"p_mahendram": "മാഹേന്ദ്രപ്പൊരുത്തം",
"p_streeDeergham": "സ്ത്രീദീർഘപ്പൊരുത്തം",
"p_yoni": "യോനിപ്പൊരുത്തം",
"p_rasi": "രാശിപ്പൊരുത്തം",
"p_rasiAdhipathi": "രാശ്യാധിപപ്പൊരുത്തം",
"p_vasyam": "വശ്യപ്പൊരുത്തം",
"p_rajju": "രജ്ജുപ്പൊരുത്തം",
"p_vedhai": "വേധപ്പൊരുത്തം",
"m_dinam": "ദൈനംദിന ആരോഗ്യം, ഐക്യം",
"m_ganam": "സ്വഭാവം (ദേവ / മനുഷ്യ / രാക്ഷസ)",
"m_mahendram": "സന്താനം, ഐശ്വര്യം",
"m_streeDeergham": "ഭാര്യയുടെ സൗഭാഗ്യം, ക്ഷേമം",
"m_yoni": "ശാരീരിക പൊരുത്തം",
"m_rasi": "കുടുംബ ഐക്യം, വംശവൃദ്ധി",
"m_rasiAdhipathi": "രാശ്യാധിപന്മാരുടെ മൈത്രി",
"m_vasyam": "പരസ്പര ആകർഷണം, സ്നേഹം",
"m_rajju": "ദാമ്പത്യ ദീർഘായുസ്സ് (ഏറ്റവും പ്രധാനം)",
"m_vedhai": "തടസ്സങ്ങളിൽനിന്നുള്ള മോചനം",
"critical": "പ്രധാനം",
"countLbl": "എണ്ണം {n}",
"gana": [
"ദേവ",
"മനുഷ്യ",
"രാക്ഷസ"
],
"rajjuN": [
"ശിരോരജ്ജു",
"കണ്ഠരജ്ജു",
"ഉദരരജ്ജു",
"കടിരജ്ജു",
"പാദരജ്ജു"
],
"yoniN": [
"കുതിര",
"ആന",
"ആട്",
"പാമ്പ്",
"നായ",
"പൂച്ച",
"എലി",
"പശു",
"പോത്ത്",
"കടുവ",
"മാൻ",
"കുരങ്ങ്",
"കീരി",
"സിംഹം"
],
"rasis": [
"മേടം",
"ഇടവം",
"മിഥുനം",
"കർക്കടകം",
"ചിങ്ങം",
"കന്നി",
"തുലാം",
"വൃശ്ചികം",
"ധനു",
"മകരം",
"കുംഭം",
"മീനം"
],
"naks": [
"അശ്വതി",
"ഭരണി",
"കാർത്തിക",
"രോഹിണി",
"മകയിരം",
"തിരുവാതിര",
"പുണർതം",
"പൂയം",
"ആയില്യം",
"മകം",
"പൂരം",
"ഉത്രം",
"അത്തം",
"ചിത്തിര",
"ചോതി",
"വിശാഖം",
"അനിഴം",
"തൃക്കേട്ട",
"മൂലം",
"പൂരാടം",
"ഉത്രാടം",
"തിരുവോണം",
"അവിട്ടം",
"ചതയം",
"പൂരുരുട്ടാതി",
"ഉത്രട്ടാതി",
"രേവതി"
],
"pl": {
"Sun": "സൂര്യൻ",
"Moon": "ചന്ദ്രൻ",
"Mars": "ചൊവ്വ",
"Mercury": "ബുധൻ",
"Jupiter": "വ്യാഴം",
"Venus": "ശുക്രൻ",
"Saturn": "ശനി",
"Rahu": "രാഹു",
"Ketu": "കേതു"
},
"ab": {
"Sun": "സൂ",
"Moon": "ച",
"Mars": "ചൊ",
"Mercury": "ബു",
"Jupiter": "വ്യാ",
"Venus": "ശു",
"Saturn": "ശ",
"Rahu": "രാ",
"Ketu": "കേ",
"Asc": "ല"
},
"rAb": "വ",
"tithis": [
"പ്രഥമ",
"ദ്വിതീയ",
"തൃതീയ",
"ചതുർത്ഥി",
"പഞ്ചമി",
"ഷഷ്ഠി",
"സപ്തമി",
"അഷ്ടമി",
"നവമി",
"ദശമി",
"ഏകാദശി",
"ദ്വാദശി",
"ത്രയോദശി",
"ചതുർദശി"
],
"pournami": "പൗർണ്ണമി",
"amavasai": "അമാവാസി",
"shukla": "വെളുത്ത പക്ഷം",
"krishna": "കറുത്ത പക്ഷം",
"days": [
"ഞായർ",
"തിങ്കൾ",
"ചൊവ്വ",
"ബുധൻ",
"വ്യാഴം",
"വെള്ളി",
"ശനി"
],
"center": "രാശി",
"centerNav": "നവാംശം",
"weekdayNote": "പഞ്ചാംഗ തീയതിയും ആഴ്ചയും വിവരങ്ങളും ജനന സ്ഥലത്തെ ഉദയം മുതൽ ഉദയം വരെയുള്ള ദിവസം അനുസരിച്ചാണ്.",
"appPitch": "Android ആപ്പ് — പരസ്യമില്ല, ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും, പാരമ്പര്യ ജാതകം പ്രിന്റ് ചെയ്യാം.",
"getApp": "ആപ്പ് നേടുക · ₹10",
"printInApp": "ആപ്പിൽ പ്രിന്റ് / PDF · ₹10",
"previewWm": "മാതൃക · ശുഭ ജാതകം ആപ്പ്",
"heroTitle": "നിങ്ങളുടെ ജാതകം, പാരമ്പര്യ രീതിയിൽ",
"heroSub": "കൃത്യമായ ജാതകം, വിവാഹപ്പൊരുത്തം, ദിവസ പഞ്ചാംഗം — സൗജന്യം, മലയാളം ഉൾപ്പെടെ 6 ഭാഷകളിൽ.",
"todayLbl": "ഇന്ന്",
"seeFull": "മുഴുവൻ പഞ്ചാംഗം ›",
"panchTitle": "ദിവസ പഞ്ചാംഗം",
"panchSub": "നിങ്ങളുടെ സ്ഥലത്തെ തിഥി, നക്ഷത്രം, യോഗം, കരണം, ശുഭ–അശുഭ സമയങ്ങൾ.",
"panchPlace": "സ്ഥലം",
"panchDate": "തീയതി",
"today": "ഇന്ന്",
"till": "വരെ",
"then": "തുടർന്ന്",
"rahuKalam": "രാഹുകാലം",
"yamagandam": "യമകണ്ടകം",
"kuligai": "ഗുളികകാലം",
"abhijit": "അഭിജിത് മുഹൂർത്തം",
"avoid": "ശുഭകാര്യങ്ങൾ ഒഴിവാക്കുക",
"goodTime": "ശുഭസമയം",
"nextDay": "അടുത്ത ദിവസം",
"moonSignToday": "ചന്ദ്രൻ",
"sunSignToday": "സൂര്യൻ",
"printPdf": "പ്രിന്റ് / PDF",
"jathagamHint": "നിങ്ങളുടെ സമ്പ്രദായ ശൈലിയിലുള്ള ജാതകപത്രം — പ്രിന്റ് ചെയ്യാം അല്ലെങ്കിൽ PDF ആയി സൂക്ഷിക്കാം.",
"matchPrintHint": "പാരമ്പര്യ പൊരുത്ത റിപ്പോർട്ട് — പ്രിന്റ് ചെയ്യാം അല്ലെങ്കിൽ PDF ആയി സൂക്ഷിക്കാം.",
"popular": "പ്രധാന നഗരങ്ങൾ",
"fromMap": "കൂടുതൽ സ്ഥലങ്ങൾ",
"placeSel": "തിരഞ്ഞെടുത്തത്",
"placeAuto": "ഉപയോഗിക്കുന്നത്",
"typeMore": "കൂടുതൽ സ്ഥലങ്ങൾക്ക് ടൈപ്പ് ചെയ്യുക",
"noMatch": "സ്ഥലം കണ്ടെത്തിയില്ല. മറ്റൊരു അക്ഷരവിന്യാസം ശ്രമിക്കുക, അല്ലെങ്കിൽ താഴെ അക്ഷാംശവും രേഖാംശവും നൽകുക.",
"fbTitle": "നിങ്ങളുടെ അഭിപ്രായം പറയൂ",
"fbSub": "തെറ്റായ ഫലം, ഇല്ലാത്ത സ്ഥലം, പുതിയ ആശയം? നിങ്ങളുടെ സന്ദേശം നേരിട്ട് നിർമ്മാതാവിന് ലഭിക്കും.",
"fbRate": "ശുഭ ജാതകം എത്രത്തോളം ഉപകാരപ്പെട്ടു?",
"fbType": "വിഷയം",
"fbMsg": "നിങ്ങളുടെ സന്ദേശം",
"fbName": "പേര് (ഐച്ഛികം)",
"fbContact": "മറുപടി വേണമെങ്കിൽ ഫോൺ അല്ലെങ്കിൽ ഇമെയിൽ (ഐച്ഛികം)",
"fbSend": "അയയ്ക്കുക",
"fbSending": "അയയ്ക്കുന്നു…",
"fbThanks": "നന്ദി! നിങ്ങളുടെ അഭിപ്രായം ലഭിച്ചു.",
"fbFail": "ഇപ്പോൾ അയയ്ക്കാനായില്ല. അൽപ്പസമയം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
"fbNeedMsg": "ദയവായി ഒരു ചെറിയ സന്ദേശം എഴുതുക.",
"fbTypes": [
"നിർദ്ദേശം",
"തെറ്റായ ഫലം",
"സ്ഥലം ഇല്ല",
"അഭിനന്ദനം",
"മറ്റുള്ളവ"
],
"lFeedback": "അഭിപ്രായം",
"sheetMatchTitle": "വിവാഹപ്പൊരുത്തം",
"sheetGroom": "വരൻ",
"sheetBride": "വധു",
"sheetScore": "പൊരുത്തം",
"sheetDosha": "ദോഷസാമ്യം",
"waSite": "കുടുംബവുമായി പങ്കിടുക",
"waHoro": "ശുഭ ജാതകത്തിൽ എന്റെ ജാതകം — {name}കൂറ്: {rasi}, നക്ഷത്രം: {star}, ലഗ്നം: {lagna}. നിങ്ങളുടേതും സൗജന്യമായി കാണൂ:",
"waMatch": "ശുഭ ജാതകത്തിൽ പൊരുത്തം: {score} — {verdict}. നിങ്ങളുടെ പൊരുത്തവും സൗജന്യമായി നോക്കൂ:",
"waSiteMsg": "സൗജന്യ ജാതകം, വിവാഹപ്പൊരുത്തം, ദിവസ പഞ്ചാംഗം — മലയാളം, തമിഴ്, തെലുങ്ക്, കന്നഡ, ഹിന്ദി, ഇംഗ്ലീഷ് ഭാഷകളിൽ. ശുഭ ജാതകം:",
"visitsLbl": "സന്ദർശനങ്ങൾ",
"lGuide": "വഴികാട്ടി",
"lAbout": "ഞങ്ങളെക്കുറിച്ച്",
"lPrivacy": "സ്വകാര്യത",
"lTerms": "നിബന്ധനകൾ",
"adLabel": "പരസ്യം",
"jathagamBtn": "പാരമ്പര്യ ജാതകം",
"father": "അച്ഛന്റെ പേര്",
"mother": "അമ്മയുടെ പേര്",
"gothram": "ഗോത്രം / കുടുംബം (ഐച്ഛികം)",
"printNow": "പ്രിന്റ്",
"close": "അടയ്ക്കുക",
"tamilDate": "തമിഴ് തീയതി",
"starLord": "നക്ഷത്രനാഥൻ",
"sunrise": "ഉദയം",
"sunset": "അസ്തമയം",
"nazhigai": "ഉദയാൽപരം നാഴിക",
"beforeSunriseNote": "ഉദയത്തിനു മുൻപ് ജനനം, അതിനാൽ പഞ്ചാംഗ ദിവസം തലേന്നത്തേതാണ്.",
"varusham": "വർഷം",
"transits": "നടപ്പ് ഗോചരം",
"transitSub": "ഇന്നത്തെ ഗ്രഹനില, നിങ്ങളുടെ കൂറിൽനിന്ന് ({r}) എണ്ണി.",
"fromMoonH": "കൂറിൽനിന്ന്",
"fromLagnaH": "ലഗ്നത്തിൽനിന്ന്",
"sadeSati": "ഏഴരശ്ശനി",
"sadePart": [
"",
"ഒന്നാം ഘട്ടം",
"രണ്ടാം ഘട്ടം (ജന്മശനി)",
"മൂന്നാം ഘട്ടം"
],
"ashtama": "അഷ്ടമശനി",
"ardhashtama": "അർദ്ധാഷ്ടമശനി",
"kandaka": "കണ്ടകശനി",
"saturnClear": "കൂറിൽനിന്ന് ഏഴരശ്ശനി, അഷ്ടമശനി, കണ്ടകശനി ഒന്നുമില്ല.",
"guruGood": "വ്യാഴം കൂറിൽനിന്ന് ശുഭ ഭാവത്തിൽ (2, 5, 7, 9, 11) സഞ്ചരിക്കുന്നു.",
"guruNeutral": "ഈ കാലയളവിൽ വ്യാഴത്തിന്റെ ഗോചരം അത്ര അനുകൂലമല്ല.",
"share": "പങ്കിടൽ ലിങ്ക് പകർത്തുക",
"copied": "ലിങ്ക് പകർത്തി",
"nodeType": "രാഹു / കേതു",
"nodeMean": "ശരാശരി (Mean)",
"nodeTrue": "സ്ഫുടം (True)",
"rulesNote": "നിയമങ്ങൾ സാധാരണ ദക്ഷിണേന്ത്യൻ രീതി പ്രകാരം: വധുവിന്റെ നക്ഷത്രം മുതൽ വരന്റെ നക്ഷത്രം വരെ എണ്ണുന്നു; രജ്ജുവും വേധവും നിർണ്ണായകം. ചില നിയമങ്ങളിൽ ജ്യോതിഷികൾക്കിടയിൽ വ്യത്യാസമുണ്ട്.",
"langName": "മലയാളം",
"langLabel": "ഭാഷ",
"tradLabel": "സമ്പ്രദായം",
"tr_ta": "തമിഴ്",
"tr_ml": "കേരളം",
"tr_te": "തെലുങ്ക്",
"tr_kn": "കന്നഡ",
"tr_hi": "ഉത്തരേന്ത്യൻ",
"chartStyle": "ചക്രശൈലി",
"southStyle": "ദക്ഷിണേന്ത്യൻ",
"northStyle": "ഉത്തരേന്ത്യൻ",
"cal_ta": "തമിഴ് തീയതി",
"cal_ml": "മലയാളം തീയതി",
"cal_te": "തെലുങ്ക് പഞ്ചാംഗം",
"cal_kn": "കന്നഡ പഞ്ചാംഗം",
"cal_hi": "ഹിന്ദു പഞ്ചാംഗം",
"lunarMonths": [
"ചൈത്രം",
"വൈശാഖം",
"ജ്യേഷ്ഠം",
"ആഷാഢം",
"ശ്രാവണം",
"ഭാദ്രപദം",
"ആശ്വിനം",
"കാർത്തികം",
"മാർഗശീർഷം",
"പൗഷം",
"മാഘം",
"ഫാൽഗുനം"
],
"malMonths": [
"മേടം",
"ഇടവം",
"മിഥുനം",
"കർക്കടകം",
"ചിങ്ങം",
"കന്നി",
"തുലാം",
"വൃശ്ചികം",
"ധനു",
"മകരം",
"കുംഭം",
"മീനം"
],
"adhika": "അധിക",
"samvFmt": "{name} സംവത്സരം",
"shakaFmt": "ശകവർഷം {n}",
"vikramFmt": "വിക്രമ സംവത് {n}",
"kollamFmt": "കൊല്ലവർഷം {n}",
"pakShort": [
"വെളുത്ത",
"കറുത്ത"
],
"poruthamTab": "10 പൊരുത്തം",
"gunaTab": "36 ഗുണം (അഷ്ടകൂടം)",
"k_varna": "വർണ്ണം",
"k_vashya": "വശ്യം",
"k_tara": "താര",
"k_yoni": "യോനി",
"k_maitri": "ഗ്രഹമൈത്രി",
"k_gana": "ഗണം",
"k_bhakoot": "ഭകൂടം (രാശി)",
"k_nadi": "നാഡി",
"mk_varna": "ആത്മീയ, തൊഴിൽ പൊരുത്തം",
"mk_vashya": "പരസ്പര ആകർഷണം",
"mk_tara": "ആരോഗ്യം, ഭാഗ്യം",
"mk_yoni": "ശാരീരിക പൊരുത്തം",
"mk_maitri": "മാനസിക പൊരുത്തം, സൗഹൃദം",
"mk_gana": "സ്വഭാവം",
"mk_bhakoot": "കുടുംബക്ഷേമം, ഐശ്വര്യം, സ്നേഹം",
"mk_nadi": "ആരോഗ്യം, സന്താനം (ഏറ്റവും പ്രധാനം)",
"points": "ഗുണം",
"gunaOutOf": "36-ൽ",
"gunaScore": "ഗുണ മേളനം",
"gvd_excellent": "എട്ടു കൂടങ്ങളിലും വളരെ നല്ല പൊരുത്തം.",
"gvd_good": "36 ഗുണ രീതിയിൽ നല്ല പൊരുത്തം.",
"gvd_average": "സ്വീകാര്യം (18 അല്ലെങ്കിൽ കൂടുതൽ), പക്ഷേ തീരുമാനത്തിനു മുൻപ് മുഴുവൻ ജാതകവും നോക്കുക.",
"gvd_notRecommended": "18-ൽ താഴെ ഗുണം; വിശദമായ ജാതക പരിശോധനയില്ലാതെ പാരമ്പര്യം ഇത് ശുപാർശ ചെയ്യുന്നില്ല.",
"nadiDosha": "നാഡീദോഷം",
"nadiDoshaNote": "ഇരുവർക്കും ഒരേ നാഡി; പാരമ്പര്യത്തിൽ ഇത് ഗുരുതര ദോഷമാണ്.",
"bhakootDosha": "ഭകൂടദോഷം",
"doshaCancelledGen": "ഉണ്ട്, പക്ഷേ പാരമ്പര്യ ഒഴിവിനാൽ പരിഹൃതം",
"varnaN": [
"",
"ശൂദ്ര",
"വൈശ്യ",
"ക്ഷത്രിയ",
"ബ്രാഹ്മണ"
],
"vashyaN": [
"ചതുഷ്പാദം",
"മാനവം",
"ജലചരം",
"വനചരം",
"കീടം"
],
"nadiN": [
"ആദി",
"മധ്യ",
"അന്ത്യ"
],
"gunaRules": "അഷ്ടകൂടം (ഗുണ മേളനം): 8 കൂടങ്ങൾ, 36 ഗുണം. 18 അല്ലെങ്കിൽ കൂടുതൽ സ്വീകാര്യം; നാഡി, ഭകൂട ദോഷങ്ങൾ വേറെ നോക്കുന്നു. ചില കാര്യങ്ങളിൽ സമ്പ്രദായങ്ങൾ തമ്മിൽ വ്യത്യാസമുണ്ട്.",
"papaTitle": "പാപസാമ്യം",
"papaPts": "{n} പാപം",
"papaOk": "സമം — വധുവിന്റെ പാപം വരന്റേതിനേക്കാൾ കൂടുതലല്ല.",
"papaBad": "സമമല്ല — വധുവിന് വരനേക്കാൾ കൂടുതൽ പാപം.",
"papaRule": "ലഗ്നം, ചന്ദ്രൻ, ശുക്രൻ എന്നിവയിൽനിന്ന് 1, 2, 4, 7, 8, 12 ഭാവങ്ങളിൽ സൂര്യൻ, ചൊവ്വ, ശനി, രാഹു; ഓരോന്നിനും ഒരു പാപം.",
"settingsT": "ക്രമീകരണങ്ങൾ",
"tradHint": "നിങ്ങളുടെ സമ്പ്രദായം അനുസരിച്ച് പഞ്ചാംഗം, ചക്രശൈലി, ചൊവ്വാദോഷ നിയമം, പൊരുത്ത രീതി, അച്ചടി രൂപം എന്നിവ മാറും.",
"shakaShort": "ശക",
"aiAbout": "AI ഫലം (ഐച്ഛികം)",
"trySample": "ഒരു ഉദാഹരണം കാണുക",
"recentT": "സമീപകാലം",
"clearT": "മായ്ക്കുക",
"aiReport": "ഈ ഫലം റിപ്പോർട്ട് ചെയ്യുക",
"aiNote2": "AI (Google Gemini) എഴുതിയത്. തെറ്റോ അനുചിതമോ ആയി എന്തെങ്കിലും ഉണ്ടെങ്കിൽ:",
"lNaks": "27 നക്ഷത്രങ്ങൾ",
"shareImg": "ചക്രം ചിത്രം",
"imgReady": "ചിത്രം സേവ് ചെയ്തു — WhatsApp-ൽ പങ്കിടൂ",
"famT": "കുടുംബം",
"famSave": "കുടുംബത്തിൽ സേവ് ചെയ്യുക",
"famSaved": "ഈ ഫോണിൽ മാത്രം സേവ് ചെയ്തു",
"famDel": "{name} — കുടുംബത്തിൽ നിന്ന് നീക്കണോ?",
"famName": "ആദ്യം പേര് നൽകുക",
"lCal": "ആഘോഷ കലണ്ടർ",
"lBaby": "കുഞ്ഞിന്റെ പേര്",
"lRasi": "12 രാശികൾ",
"lPanchCity": "നഗരം തിരിച്ച് പഞ്ചാംഗം",
"lHow": "കണക്കുകൂട്ടൽ രീതി",
"lTemples": "Temple guide (English)",
"lPari": "പരിഹാരം (English)",
"pariLink": "പരമ്പരാഗത പരിഹാരങ്ങൾ (English)",
"pariDasa": "{p} ദശയിലെ പരിഹാരം (English)",
"exH": "ശുഭ ജാതകത്തിൽ കൂടുതൽ",
"exShort": "കൂടുതൽ",
"exPanch": "ഇന്നത്തെ തിഥി, നക്ഷത്രം, രാഹുകാലം",
"exCal": "ഏകാദശി, പ്രദോഷം, വാവ്, ആഘോഷങ്ങൾ",
"exNaks": "സ്വഭാവം, ചേരുന്ന നക്ഷത്രങ്ങൾ, പൊരുത്തം",
"exRasi": "നാഥൻ, നക്ഷത്രങ്ങൾ, ഈ മാസത്തെ ഗോചരം",
"exBaby": "ഓരോ നക്ഷത്ര പാദത്തിനും പേരക്ഷരം",
"exHow": "രീതിയും കൃത്യതയും",
"tabHome": "ഹോം",
"navMatch": "പൊരുത്തം",
"navCal": "കലണ്ടർ",
"navTemples": "ക്ഷേത്രങ്ങൾ",
"navFest": "ആഘോഷങ്ങൾ",
"navNaks": "നക്ഷത്രങ്ങൾ",
"navRasi": "രാശികൾ",
"navBaby": "പേരുകൾ",
"qHoro": "ജാതകം തയ്യാറാക്കുക",
"qHoroS": "ജാതകചക്രം, ദശ, ദോഷങ്ങൾ, പരമ്പരാഗത പ്രിന്റ്",
"qMatch": "വിവാഹ പൊരുത്തം",
"qMatchS": "10 പൊരുത്തം, 36 ഗുണം",
"qPanch": "ഇന്നത്തെ പഞ്ചാംഗം",
"qPanchS": "ഏതു സ്ഥലത്തിനും രാഹുകാലം, തിഥി, നക്ഷത്രം",
"upcH": "വരാനിരിക്കുന്ന പുണ്യദിനങ്ങൾ",
"upcMore": "മുഴുവൻ കലണ്ടർ →",
"upcToday": "ഇന്ന്",
"upcTom": "നാളെ",
"upcIn": "{n} ദിവസത്തിൽ",
"navVastu": "വാസ്തു",
"moonrise": "ചന്ദ്രോദയം",
"moonset": "ചന്ദ്രാസ്തമയം",
"sunRS": "സൂര്യോദയം · അസ്തമയം",
"moonRS": "ചന്ദ്രോദയം · അസ്തമയം",
"noMoonEv": "ഇന്നില്ല",
"weatherL": "{p} കാലാവസ്ഥ ↗",
"lookT": "രൂപം",
"modeL": "പകൽ / രാത്രി",
"palL": "ആപ്പ് നിറം",
"soolam": "ശൂലം (ഒഴിവാക്കേണ്ട ദിശ)",
"dirs4": [
"കിഴക്ക്",
"തെക്ക്",
"പടിഞ്ഞാറ്",
"വടക്ക്"
],
"soolamPari": [
"",
"",
"",
""
],
"nextL": "അടുത്തത്",
"nextMatchS": "വധൂവരന്മാരുടെ 10 പൊരുത്തം നോക്കുക",
"bnHoro": "ജാതകം",
"todT": "ഇന്നത്തെ ക്ഷേത്രം",
"todS": "{day} — {graha} ദിനം. നവഗ്രഹ ക്ഷേത്രം:",
"years60": [
"പ്രഭവ",
"വിഭവ",
"ശുക്ല",
"പ്രമോദൂത",
"പ്രജോത്പത്തി",
"ആംഗീരസ",
"ശ്രീമുഖ",
"ഭാവ",
"യുവ",
"ധാതൃ",
"ഈശ്വര",
"ബഹുധാന്യ",
"പ്രമാഥി",
"വിക്രമ",
"വൃഷ",
"ചിത്രഭാനു",
"സ്വഭാനു",
"താരണ",
"പാർഥിവ",
"വ്യയ",
"സർവജിത്",
"സർവധാരി",
"വിരോധി",
"വികൃതി",
"ഖര",
"നംദന",
"വിജയ",
"ജയ",
"മന്മഥ",
"ദുർമുഖി",
"ഹേവിലംബി",
"വിലംബി",
"വികാരി",
"ശാർവരി",
"പ്ലവ",
"ശുഭകൃത്",
"ശോഭകൃത്",
"ക്രോധി",
"വിശ്വാവസു",
"പരാഭവ",
"പ്ലവംഗ",
"കീലക",
"സൗമ്യ",
"സാധാരണ",
"വിരോധികൃത്",
"പരിധാവി",
"പ്രമാദീച",
"ആനംദ",
"രാക്ഷസ",
"നല",
"പിംഗല",
"കാലയുക്തി",
"സിദ്ധാർഥി",
"രൗദ്രി",
"ദുർമതി",
"ദുംദുഭി",
"രുധിരോദ്ഗാരി",
"രക്താക്ഷി",
"ക്രോധന",
"അക്ഷയ"
],
"yogas": [
"വിഷ്കംഭ",
"പ്രീതി",
"ആയുഷ്മാൻ",
"സൗഭാഗ്യ",
"ശോഭന",
"അതിഗംഡ",
"സുകർമാ",
"ധൃതി",
"ശൂല",
"ഗംഡ",
"വൃദ്ധി",
"ധ്രുവ",
"വ്യാഘാത",
"ഹർഷണ",
"വജ്ര",
"സിദ്ധി",
"വ്യതീപാത",
"വരീയാൻ",
"പരിഘ",
"ശിവ",
"സിദ്ധ",
"സാധ്യ",
"ശുഭ",
"ശുക്ല",
"ബ്രഹ്മ",
"ഇന്ദ്ര",
"വൈധൃതി"
],
"karanas": [
"ബവ",
"ബാലവ",
"കൗലവ",
"തൈതില",
"ഗര",
"വണിജ",
"വിഷ്ടി",
"ശകുനി",
"ചതുഷ്പാദ",
"നാഗ",
"കിംസ്തുഘ്ന"
],
"months": [
"ചിത്തിരൈ",
"വൈകാസി",
"ആനി",
"ആഡി",
"ആവണി",
"പുരട്ടാസി",
"ഐപ്പസി",
"കാർത്തികൈ",
"മാർഗളി",
"തൈ",
"മാസി",
"പംഗുനി"
],
"rasisEn": [
"Aries",
"Taurus",
"Gemini",
"Cancer",
"Leo",
"Virgo",
"Libra",
"Scorpio",
"Sagittarius",
"Capricorn",
"Aquarius",
"Pisces"
],
"sloka": "ജനനീ ജന്മസൗഖ്യാനാം വർധനീ കുലസംപദാം ।<br>പദവീ പൂർവപുണ്യാനാം ലിഖ്യതേ ജന്മപത്രികാ ॥"
}
};

;
// Suba Jathagam — regional culture layer: traditions, print text per language, print themes, place names.
// Loaded before the app script; exposes window.SJC.
(function (root) {
  'use strict';
  const LANGS = [['en', 'English'], ['ta', 'தமிழ்'], ['ml', 'മലയാളം'], ['te', 'తెలుగు'], ['kn', 'ಕನ್ನಡ'], ['hi', 'हिन्दी']];

  // Tradition: Mars dosha houses, default chart style, default matching method, panchangam home town
  const TRADS = {
    ta: { mars: [2, 4, 7, 8, 12], chart: 'south', match: 'porutham' },
    ml: { mars: [2, 4, 7, 8, 12], chart: 'south', match: 'porutham', papa: true },
    te: { mars: [2, 4, 7, 8, 12], chart: 'south', match: 'guna' },
    kn: { mars: [2, 4, 7, 8, 12], chart: 'south', match: 'guna' },
    hi: { mars: [1, 4, 7, 8, 12], chart: 'north', match: 'guna' }
  };
  const PANCH_HOME = {
    en: { name: 'Chennai', ta: 'சென்னை', adm: 'Tamil Nadu', cc: 'IN', lat: 13.0878, lon: 80.2785, tz: 'Asia/Kolkata' },
    ta: { name: 'Chennai', ta: 'சென்னை', adm: 'Tamil Nadu', cc: 'IN', lat: 13.0878, lon: 80.2785, tz: 'Asia/Kolkata' },
    ml: { name: 'Kochi', ta: 'கொச்சி', adm: 'Kerala', cc: 'IN', lat: 9.9399, lon: 76.2602, tz: 'Asia/Kolkata', nat: ['कोच्चि', 'కొచ్చి', 'ಕೊಚ್ಚಿ', 'കൊച്ചി'] },
    te: { name: 'Hyderabad', ta: 'ஹைதராபாத்', adm: 'Telangana', cc: 'IN', lat: 17.384, lon: 78.4564, tz: 'Asia/Kolkata', nat: ['हैदराबाद', 'హైదరాబాద్', 'ಹೈದರಾಬಾದ್', 'ഹൈദരാബാദ്'] },
    kn: { name: 'Bengaluru', ta: 'பெங்களூர்', adm: 'Karnataka', cc: 'IN', lat: 12.9719, lon: 77.5937, tz: 'Asia/Kolkata', nat: ['बेंगलुरु', 'బెంగళూరు', 'ಬೆಂಗಳೂರು', 'ബെംഗളൂരു'] },
    hi: { name: 'New Delhi', ta: 'புது தில்லி', adm: 'Delhi', cc: 'IN', lat: 28.6139, lon: 77.209, tz: 'Asia/Kolkata', nat: ['नई दिल्ली', 'న్యూఢిల్లీ', 'ನವದೆಹಲಿ', 'ന്യൂഡൽഹി'] }
  };
  const POPULAR = {
    en: ['Chennai', 'Bengaluru', 'Hyderabad', 'Mumbai', 'New Delhi', 'Kochi', 'Kolkata', 'Pune', 'Singapore', 'Dubai'],
    ta: ['Chennai', 'Madurai', 'Coimbatore', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Thanjavur', 'Bengaluru', 'Singapore', 'Colombo'],
    ml: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Palakkad', 'Kottayam', 'Dubai', 'Bengaluru'],
    te: ['Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Warangal', 'Nellore', 'Kakinada', 'Bengaluru', 'Chennai'],
    kn: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Belagavi', 'Kalaburagi', 'Davangere', 'Udupi', 'Shivamogga', 'Chennai'],
    hi: ['New Delhi', 'Mumbai', 'Lucknow', 'Jaipur', 'Patna', 'Bhopal', 'Varanasi', 'Kanpur', 'Indore', 'Ahmedabad']
  };
  const NAT_IDX = { hi: 0, te: 1, kn: 2, ml: 3 };

  const CC = ['IN', 'LK', 'SG', 'MY', 'AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'GB', 'US', 'CA', 'AU', 'NZ', 'ZA', 'MU', 'FR', 'DE', 'RE'];
  const CN = {
    en: ['India', 'Sri Lanka', 'Singapore', 'Malaysia', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'UK', 'USA', 'Canada', 'Australia', 'New Zealand', 'South Africa', 'Mauritius', 'France', 'Germany', 'Réunion'],
    ta: ['இந்தியா', 'இலங்கை', 'சிங்கப்பூர்', 'மலேசியா', 'ஐக்கிய அரபு அமீரகம்', 'சவுதி அரேபியா', 'கத்தார்', 'குவைத்', 'ஓமன்', 'பஹ்ரைன்', 'ஐக்கிய இராச்சியம்', 'அமெரிக்கா', 'கனடா', 'ஆஸ்திரேலியா', 'நியூசிலாந்து', 'தென்னாப்பிரிக்கா', 'மொரிசியஸ்', 'பிரான்ஸ்', 'ஜெர்மனி', 'ரீயூனியன்'],
    hi: ['भारत', 'श्रीलंका', 'सिंगापुर', 'मलेशिया', 'यूएई', 'सऊदी अरब', 'क़तर', 'कुवैत', 'ओमान', 'बहरीन', 'ब्रिटेन', 'अमेरिका', 'कनाडा', 'ऑस्ट्रेलिया', 'न्यूज़ीलैंड', 'दक्षिण अफ़्रीका', 'मॉरीशस', 'फ़्रांस', 'जर्मनी', 'रीयूनियन'],
    te: ['భారతదేశం', 'శ్రీలంక', 'సింగపూర్', 'మలేషియా', 'యూఏఈ', 'సౌదీ అరేబియా', 'ఖతార్', 'కువైట్', 'ఒమన్', 'బహ్రెయిన్', 'యునైటెడ్ కింగ్‌డమ్', 'అమెరికా', 'కెనడా', 'ఆస్ట్రేలియా', 'న్యూజిలాండ్', 'దక్షిణాఫ్రికా', 'మారిషస్', 'ఫ్రాన్స్', 'జర్మనీ', 'రీయూనియన్'],
    kn: ['ಭಾರತ', 'ಶ್ರೀಲಂಕಾ', 'ಸಿಂಗಾಪುರ', 'ಮಲೇಷ್ಯಾ', 'ಯುಎಇ', 'ಸೌದಿ ಅರೇಬಿಯಾ', 'ಕತಾರ್', 'ಕುವೈತ್', 'ಒಮಾನ್', 'ಬಹ್ರೇನ್', 'ಯುನೈಟೆಡ್ ಕಿಂಗ್‌ಡಮ್', 'ಅಮೆರಿಕ', 'ಕೆನಡಾ', 'ಆಸ್ಟ್ರೇಲಿಯಾ', 'ನ್ಯೂಜಿಲೆಂಡ್', 'ದಕ್ಷಿಣ ಆಫ್ರಿಕಾ', 'ಮಾರಿಷಸ್', 'ಫ್ರಾನ್ಸ್', 'ಜರ್ಮನಿ', 'ರಿಯೂನಿಯನ್'],
    ml: ['ഇന്ത്യ', 'ശ്രീലങ്ക', 'സിംഗപ്പൂർ', 'മലേഷ്യ', 'യുഎഇ', 'സൗദി അറേബ്യ', 'ഖത്തർ', 'കുവൈറ്റ്', 'ഒമാൻ', 'ബഹ്റൈൻ', 'യുണൈറ്റഡ് കിംഗ്ഡം', 'അമേരിക്ക', 'കാനഡ', 'ഓസ്ട്രേലിയ', 'ന്യൂസിലൻഡ്', 'ദക്ഷിണാഫ്രിക്ക', 'മൗറീഷ്യസ്', 'ഫ്രാൻസ്', 'ജർമ്മനി', 'റീയൂണിയൻ']
  };
  const COUNTRY = {};
  CC.forEach((c, i) => { COUNTRY[c] = {}; for (const l in CN) COUNTRY[c][l] = CN[l][i]; });

  const SN = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Uttar Pradesh', 'Madhya Pradesh', 'Gujarat', 'Rajasthan', 'Bihar', 'West Bengal', 'Punjab', 'Odisha', 'Haryana', 'Delhi', 'Chhattisgarh', 'Assam', 'Jharkhand', 'Uttarakhand', 'Goa', 'Himachal Pradesh', 'Puducherry', 'Andaman and Nicobar', 'Chandigarh'];
  const ST = {
    ta: ['தமிழ்நாடு', 'கேரளா', 'கர்நாடகா', 'ஆந்திரப் பிரதேசம்', 'தெலங்காணா', 'மகாராஷ்டிரா', 'உத்தரப் பிரதேசம்', 'மத்தியப் பிரதேசம்', 'குஜராத்', 'ராஜஸ்தான்', 'பீகார்', 'மேற்கு வங்காளம்', 'பஞ்சாப்', 'ஒடிசா', 'ஹரியானா', 'தில்லி', 'சத்தீஸ்கர்', 'அசாம்', 'ஜார்க்கண்ட்', 'உத்தராகண்ட்', 'கோவா', 'இமாச்சலப் பிரதேசம்', 'புதுச்சேரி', 'அந்தமான் நிக்கோபார்', 'சண்டிகர்'],
    hi: ['तमिलनाडु', 'केरल', 'कर्नाटक', 'आंध्र प्रदेश', 'तेलंगाना', 'महाराष्ट्र', 'उत्तर प्रदेश', 'मध्य प्रदेश', 'गुजरात', 'राजस्थान', 'बिहार', 'पश्चिम बंगाल', 'पंजाब', 'ओडिशा', 'हरियाणा', 'दिल्ली', 'छत्तीसगढ़', 'असम', 'झारखंड', 'उत्तराखंड', 'गोवा', 'हिमाचल प्रदेश', 'पुदुच्चेरी', 'अंडमान और निकोबार', 'चंडीगढ़'],
    te: ['తమిళనాడు', 'కేరళ', 'కర్ణాటక', 'ఆంధ్రప్రదేశ్', 'తెలంగాణ', 'మహారాష్ట్ర', 'ఉత్తరప్రదేశ్', 'మధ్యప్రదేశ్', 'గుజరాత్', 'రాజస్థాన్', 'బీహార్', 'పశ్చిమ బెంగాల్', 'పంజాబ్', 'ఒడిశా', 'హర్యానా', 'ఢిల్లీ', 'ఛత్తీస్‌గఢ్', 'అస్సాం', 'ఝార్ఖండ్', 'ఉత్తరాఖండ్', 'గోవా', 'హిమాచల్ ప్రదేశ్', 'పుదుచ్చేరి', 'అండమాన్ నికోబార్', 'చండీగఢ్'],
    kn: ['ತಮಿಳುನಾಡು', 'ಕೇರಳ', 'ಕರ್ನಾಟಕ', 'ಆಂಧ್ರಪ್ರದೇಶ', 'ತೆಲಂಗಾಣ', 'ಮಹಾರಾಷ್ಟ್ರ', 'ಉತ್ತರ ಪ್ರದೇಶ', 'ಮಧ್ಯಪ್ರದೇಶ', 'ಗುಜರಾತ್', 'ರಾಜಸ್ಥಾನ', 'ಬಿಹಾರ', 'ಪಶ್ಚಿಮ ಬಂಗಾಳ', 'ಪಂಜಾಬ್', 'ಒಡಿಶಾ', 'ಹರಿಯಾಣ', 'ದೆಹಲಿ', 'ಛತ್ತೀಸ್‌ಗಢ', 'ಅಸ್ಸಾಂ', 'ಜಾರ್ಖಂಡ್', 'ಉತ್ತರಾಖಂಡ', 'ಗೋವಾ', 'ಹಿಮಾಚಲ ಪ್ರದೇಶ', 'ಪುದುಚೇರಿ', 'ಅಂಡಮಾನ್ ನಿಕೋಬಾರ್', 'ಚಂಡೀಗಢ'],
    ml: ['തമിഴ്‌നാട്', 'കേരളം', 'കർണാടക', 'ആന്ധ്രാപ്രദേശ്', 'തെലങ്കാന', 'മഹാരാഷ്ട്ര', 'ഉത്തർപ്രദേശ്', 'മധ്യപ്രദേശ്', 'ഗുജറാത്ത്', 'രാജസ്ഥാൻ', 'ബിഹാർ', 'പശ്ചിമ ബംഗാൾ', 'പഞ്ചാബ്', 'ഒഡീഷ', 'ഹരിയാന', 'ഡൽഹി', 'ഛത്തീസ്ഗഢ്', 'അസം', 'ഝാർഖണ്ഡ്', 'ഉത്തരാഖണ്ഡ്', 'ഗോവ', 'ഹിമാചൽ പ്രദേശ്', 'പുതുച്ചേരി', 'ആൻഡമാൻ നിക്കോബാർ', 'ചണ്ഡീഗഢ്']
  };
  const STATES = {};
  SN.forEach((s, i) => { STATES[s] = {}; for (const l in ST) STATES[s][l] = ST[l][i]; });

  // ---------- print text, one block per language ----------
  const kvKeys = ['name', 'dob', 'tob', 'place', 'lagna', 'rasi', 'star', 'pada', 'gothram', 'naz', 'rise', 'ayan'];
  const kv = arr => Object.fromEntries(kvKeys.map((k, i) => [k, arr[i]]));
  const JT = {
    ta: {
      sloka: 'ஜனனீ ஜன்ம ஸௌக்யானாம் வர்த்தனீ குலஸம்பதாம் ।<br>பதவீ பூர்வ புண்யானாம் லிக்யதே ஜன்மபத்ரிகா ॥',
      invo: 'ஸ்ரீ விநாயகர் துணை', title: 'ஜனன ஜாதகம்', navaT: 'நவக்கிரக துணை', navaS: 'ஓம் நவக்கிரஹ தேவதாப்யோ நம:', bhuktiT: 'நடப்பு தசா புக்திகள்',
      dayFull: ['ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை', 'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை'],
      son: 'புத்திரனாக', daughter: 'புத்திரியாக', child: 'மகவாக', lagnaRow: 'லக்னம்',
      kv: kv(['பெயர்', 'பிறந்த தேதி', 'பிறந்த நேரம்', 'பிறந்த ஊர்', 'லக்னம்', 'ராசி', 'நட்சத்திரம்', 'பாதம்', 'கோத்திரம்', 'உதயாதி நாழிகை', 'சூரிய உதயம்', 'அயனாம்சம்']),
      rasi: 'ராசி', amsam: 'நவாம்சம்', grahaNilai: 'ஜனன கால கிரக நிலை', dasaIruppu: 'ஜனன கால தசா இருப்பு', dasaTitle: 'விம்சோத்தரி மகா தசைகள்',
      th: ['கிரகம்', 'ராசி', 'பாகை', 'நட்சத்திரம்', 'பாதம்', 'நவாம்சம்', 'நிலை'], dth: ['தசை', 'தொடக்கம்', 'முடிவு'],
      panch: 'பஞ்சாங்கக் குறிப்பு', astrologer: 'ஜோதிடர் கையொப்பம்', date: 'தேதி', subham: 'சுபம்',
      blessing: 'ஸர்வே ஜனா: ஸுகினோ பவந்து', note: 'லஹிரி அயனாம்சம் · திருக்கணித முறை · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> தசை இருப்பு <b>${y}</b> வருடம் <b>${m}</b> மாதம் <b>${d}</b> நாள்`,
      prose: x => `ஸ்வஸ்திஸ்ரீ ${x.tam ? `<b>${x.tam.year}</b> வருஷம் <b>${x.tam.month}</b> மாதம் <b>${x.tam.tdate}</b>-ம் தேதி` : `<b>${x.cal}</b>`} (${x.gdate}) <b>${x.day}</b>, ${x.paksha} <b>${x.tithi}</b> திதி, <b>${x.star}</b> நட்சத்திரம் <b>${x.pada}</b>-ம் பாதம், <b>${x.yoga}</b> யோகம், <b>${x.karana}</b> கரணம் கூடிய சுபதினத்தில், சூரிய உதயாதி நாழிகை <b>${x.naz}</b>-க்கு (<b>${x.time}</b> மணிக்கு), <b>${x.place}</b> நகரில், <b>${x.lagna}</b> லக்னத்தில், <b>${x.rasi}</b> ராசியில்${x.parents ? `, ${x.parents}` : ''} <b>${x.name}</b> ஜனனம்.`,
      parents: (f, m, rel) => f && m ? `திரு. <b>${f}</b> — திருமதி. <b>${m}</b> தம்பதியருக்கு ${rel}` : f ? `திரு. <b>${f}</b> அவர்களுக்கு ${rel}` : m ? `திருமதி. <b>${m}</b> அவர்களுக்கு ${rel}` : ''
    },
    ml: {
      invo: 'ഹരിഃ ശ്രീ ഗണപതയേ നമഃ · അവിഘ്നമസ്തു', title: 'ജാതകം', navaT: 'നവഗ്രഹങ്ങൾ', navaS: 'ഓം നവഗ്രഹ ദേവതാഭ്യോ നമഃ', bhuktiT: 'നടപ്പുദശയിലെ അപഹാരങ്ങൾ',
      dayFull: ['ഞായറാഴ്ച', 'തിങ്കളാഴ്ച', 'ചൊവ്വാഴ്ച', 'ബുധനാഴ്ച', 'വ്യാഴാഴ്ച', 'വെള്ളിയാഴ്ച', 'ശനിയാഴ്ച'],
      son: 'പുത്രനായി', daughter: 'പുത്രിയായി', child: 'സന്താനമായി', lagnaRow: 'ലഗ്നം',
      kv: kv(['പേര്', 'ജനനത്തീയതി', 'ജനനസമയം', 'ജനനസ്ഥലം', 'ലഗ്നം', 'രാശി', 'നക്ഷത്രം', 'പാദം', 'ഗോത്രം', 'ഉദയാൽപരം നാഴിക', 'സൂര്യോദയം', 'അയനാംശം']),
      rasi: 'രാശിചക്രം', amsam: 'നവാംശകം', grahaNilai: 'ജനനസമയ ഗ്രഹസ്ഥിതി', dasaIruppu: 'ജനനസമയ ദശാശിഷ്ടം', dasaTitle: 'വിംശോത്തരി മഹാദശകൾ',
      th: ['ഗ്രഹം', 'രാശി', 'ഭാഗ', 'നക്ഷത്രം', 'പാദം', 'നവാംശം', 'സ്ഥിതി'], dth: ['ദശ', 'ആരംഭം', 'അവസാനം'],
      panch: 'ജനനസമയ പഞ്ചാംഗം', astrologer: 'ജ്യോതിഷിയുടെ ഒപ്പ്', date: 'തീയതി', subham: 'ശുഭം',
      blessing: 'സർവേ ജനാഃ സുഖിനോ ഭവന്തു', note: 'ലാഹിരി അയനാംശം · ദൃക്ഗണിതം · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> ദശ ശിഷ്ടം <b>${y}</b> വർഷം <b>${m}</b> മാസം <b>${d}</b> ദിവസം`,
      prose: x => `ശുഭമസ്തു. <b>${x.cal}</b> (${x.gdate}) <b>${x.day}</b>, ${x.paksha} <b>${x.tithi}</b> തിഥി, <b>${x.star}</b> നക്ഷത്രം <b>${x.pada}</b>-ാം പാദം, <b>${x.yoga}</b> യോഗം, <b>${x.karana}</b> കരണം എന്നിവ ചേർന്ന ശുഭദിനത്തിൽ, ഉദയാൽപരം <b>${x.naz}</b> നാഴികയ്ക്ക് (<b>${x.time}</b>), <b>${x.place}</b> എന്ന സ്ഥലത്ത്, <b>${x.lagna}</b> ലഗ്നത്തിൽ, <b>${x.rasi}</b> രാശിയിൽ${x.parents ? `, ${x.parents}` : ''} <b>${x.name}</b> ജനിച്ചു.`,
      parents: (f, m, rel) => f && m ? `ശ്രീ <b>${f}</b>, ശ്രീമതി <b>${m}</b> ദമ്പതികളുടെ ${rel}` : f ? `ശ്രീ <b>${f}</b>-ന്റെ ${rel}` : m ? `ശ്രീമതി <b>${m}</b>-യുടെ ${rel}` : ''
    },
    te: {
      invo: 'శ్రీ గణేశాయ నమః · శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు', title: 'జన్మ పత్రిక', navaT: 'నవగ్రహ స్తుతి', navaS: 'ఓం నవగ్రహ దేవతాభ్యో నమః', bhuktiT: 'ప్రస్తుత దశలో అంతర్దశలు',
      dayFull: ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'],
      son: 'పుత్రునిగా', daughter: 'పుత్రికగా', child: 'సంతానంగా', lagnaRow: 'లగ్నం',
      kv: kv(['పేరు', 'జన్మ తేదీ', 'జన్మ సమయం', 'జన్మ స్థలం', 'లగ్నం', 'రాశి', 'నక్షత్రం', 'పాదం', 'గోత్రం', 'ఉదయాది ఘడియలు', 'సూర్యోదయం', 'అయనాంశ']),
      rasi: 'రాశి చక్రం', amsam: 'నవాంశ చక్రం', grahaNilai: 'జన్మ కాల గ్రహ స్థితి', dasaIruppu: 'జన్మ కాల దశా శేషం', dasaTitle: 'వింశోత్తరి మహాదశలు',
      th: ['గ్రహం', 'రాశి', 'భాగలు', 'నక్షత్రం', 'పాదం', 'నవాంశ', 'స్థితి'], dth: ['దశ', 'ప్రారంభం', 'ముగింపు'],
      panch: 'జన్మ కాల పంచాంగం', astrologer: 'జ్యోతిష్కుని సంతకం', date: 'తేదీ', subham: 'శుభం',
      blessing: 'సర్వే జనాః సుఖినో భవంతు', note: 'లాహిరి అయనాంశ · దృక్ గణితం · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> దశా శేషం <b>${y}</b> సంవత్సరాలు <b>${m}</b> నెలలు <b>${d}</b> రోజులు`,
      prose: x => `స్వస్తి శ్రీ <b>${x.cal}</b> (${x.gdate}) <b>${x.day}</b>, ${x.paksha} <b>${x.tithi}</b> తిథి, <b>${x.star}</b> నక్షత్రం <b>${x.pada}</b>వ పాదం, <b>${x.yoga}</b> యోగం, <b>${x.karana}</b> కరణం కూడిన శుభ దినమున, సూర్యోదయాది <b>${x.naz}</b> ఘడియలకు (<b>${x.time}</b>), <b>${x.place}</b> ప్రాంతంలో, <b>${x.lagna}</b> లగ్నమున, <b>${x.rasi}</b> రాశియందు${x.parents ? `, ${x.parents}` : ''} <b>${x.name}</b> జన్మించెను.`,
      parents: (f, m, rel) => f && m ? `శ్రీ <b>${f}</b>, శ్రీమతి <b>${m}</b> దంపతులకు ${rel}` : f ? `శ్రీ <b>${f}</b> గారికి ${rel}` : m ? `శ్రీమతి <b>${m}</b> గారికి ${rel}` : ''
    },
    kn: {
      invo: 'ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ · ಶ್ರೀ ಗುರುಭ್ಯೋ ನಮಃ', title: 'ಜನ್ಮ ಕುಂಡಲಿ', navaT: 'ನವಗ್ರಹ ಸ್ತುತಿ', navaS: 'ಓಂ ನವಗ್ರಹ ದೇವತಾಭ್ಯೋ ನಮಃ', bhuktiT: 'ಪ್ರಸ್ತುತ ದಶೆಯ ಭುಕ್ತಿಗಳು',
      dayFull: ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'],
      son: 'ಪುತ್ರನಾಗಿ', daughter: 'ಪುತ್ರಿಯಾಗಿ', child: 'ಮಗುವಾಗಿ', lagnaRow: 'ಲಗ್ನ',
      kv: kv(['ಹೆಸರು', 'ಜನ್ಮ ದಿನಾಂಕ', 'ಜನ್ಮ ಸಮಯ', 'ಜನ್ಮ ಸ್ಥಳ', 'ಲಗ್ನ', 'ರಾಶಿ', 'ನಕ್ಷತ್ರ', 'ಪಾದ', 'ಗೋತ್ರ', 'ಉದಯಾದಿ ಘಳಿಗೆ', 'ಸೂರ್ಯೋದಯ', 'ಅಯನಾಂಶ']),
      rasi: 'ರಾಶಿ ಚಕ್ರ', amsam: 'ನವಾಂಶ ಚಕ್ರ', grahaNilai: 'ಜನ್ಮ ಕಾಲದ ಗ್ರಹ ಸ್ಥಿತಿ', dasaIruppu: 'ಜನ್ಮ ಕಾಲದ ದಶಾ ಶೇಷ', dasaTitle: 'ವಿಂಶೋತ್ತರಿ ಮಹಾದಶೆಗಳು',
      th: ['ಗ್ರಹ', 'ರಾಶಿ', 'ಅಂಶ', 'ನಕ್ಷತ್ರ', 'ಪಾದ', 'ನವಾಂಶ', 'ಸ್ಥಿತಿ'], dth: ['ದಶೆ', 'ಆರಂಭ', 'ಅಂತ್ಯ'],
      panch: 'ಜನ್ಮ ಕಾಲದ ಪಂಚಾಂಗ', astrologer: 'ಜ್ಯೋತಿಷಿಗಳ ಸಹಿ', date: 'ದಿನಾಂಕ', subham: 'ಶುಭಮಸ್ತು',
      blessing: 'ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು', note: 'ಲಾಹಿರಿ ಅಯನಾಂಶ · ದೃಕ್ ಗಣಿತ · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> ದಶಾ ಶೇಷ <b>${y}</b> ವರ್ಷ <b>${m}</b> ತಿಂಗಳು <b>${d}</b> ದಿನ`,
      prose: x => `ಸ್ವಸ್ತಿ ಶ್ರೀ <b>${x.cal}</b> (${x.gdate}) <b>${x.day}</b>, ${x.paksha} <b>${x.tithi}</b> ತಿಥಿ, <b>${x.star}</b> ನಕ್ಷತ್ರ <b>${x.pada}</b>ನೇ ಪಾದ, <b>${x.yoga}</b> ಯೋಗ, <b>${x.karana}</b> ಕರಣ ಕೂಡಿದ ಶುಭ ದಿನದಂದು, ಸೂರ್ಯೋದಯಾದಿ <b>${x.naz}</b> ಘಳಿಗೆಗೆ (<b>${x.time}</b>), <b>${x.place}</b> ಸ್ಥಳದಲ್ಲಿ, <b>${x.lagna}</b> ಲಗ್ನದಲ್ಲಿ, <b>${x.rasi}</b> ರಾಶಿಯಲ್ಲಿ${x.parents ? `, ${x.parents}` : ''} <b>${x.name}</b> ಜನನ.`,
      parents: (f, m, rel) => f && m ? `ಶ್ರೀ <b>${f}</b> ಮತ್ತು ಶ್ರೀಮತಿ <b>${m}</b> ದಂಪತಿಗಳಿಗೆ ${rel}` : f ? `ಶ್ರೀ <b>${f}</b> ಅವರಿಗೆ ${rel}` : m ? `ಶ್ರೀಮತಿ <b>${m}</b> ಅವರಿಗೆ ${rel}` : ''
    },
    hi: {
      invo: '॥ श्री गणेशाय नमः ॥', title: 'जन्म कुण्डली', navaT: 'नवग्रह', navaS: 'ॐ नवग्रहदेवताभ्यो नमः', bhuktiT: 'वर्तमान महादशा की अंतर्दशाएँ',
      dayFull: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
      son: 'पुत्र', daughter: 'पुत्री', child: 'संतान', lagnaRow: 'लग्न',
      kv: kv(['नाम', 'जन्म तिथि', 'जन्म समय', 'जन्म स्थान', 'लग्न', 'राशि', 'नक्षत्र', 'चरण', 'गोत्र', 'इष्टकाल (घटी)', 'सूर्योदय', 'अयनांश']),
      rasi: 'लग्न कुण्डली', amsam: 'नवांश कुण्डली', grahaNilai: 'जन्मकालीन ग्रह स्पष्ट', dasaIruppu: 'जन्म समय दशा शेष', dasaTitle: 'विंशोत्तरी महादशा',
      th: ['ग्रह', 'राशि', 'अंश', 'नक्षत्र', 'चरण', 'नवांश', 'स्थिति'], dth: ['दशा', 'आरंभ', 'समाप्ति'],
      panch: 'जन्मकालीन पंचांग', astrologer: 'ज्योतिषी के हस्ताक्षर', date: 'दिनांक', subham: 'शुभम्',
      blessing: 'सर्वे जनाः सुखिनो भवन्तु', note: 'लाहिड़ी अयनांश · दृक् गणित · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> महादशा शेष <b>${y}</b> वर्ष <b>${m}</b> मास <b>${d}</b> दिन`,
      prose: x => `स्वस्ति श्री <b>${x.cal}</b> (${x.gdate}), <b>${x.day}</b>, ${x.paksha} <b>${x.tithi}</b> तिथि, <b>${x.star}</b> नक्षत्र के <b>${x.pada}</b> चरण, <b>${x.yoga}</b> योग एवं <b>${x.karana}</b> करण से युक्त शुभ दिन, सूर्योदय से <b>${x.naz}</b> घटी पर (<b>${x.time}</b> बजे), <b>${x.place}</b> स्थान पर, <b>${x.lagna}</b> लग्न एवं <b>${x.rasi}</b> राशि में${x.parents ? `, ${x.parents}` : ''} <b>${x.name}</b> का जन्म हुआ।`,
      parents: (f, m, rel) => f && m ? `श्री <b>${f}</b> एवं श्रीमती <b>${m}</b> के ${rel}` : f ? `श्री <b>${f}</b> के ${rel}` : m ? `श्रीमती <b>${m}</b> के ${rel}` : ''
    },
    en: {
      invo: 'Sri Vinayagar Thunai', title: 'Janana Jathagam', navaT: 'Navagraha Thunai', navaS: 'Om Navagraha Devatābhyo Namaḥ', bhuktiT: 'Bhuktis of the current dasa',
      sloka: 'Jananī janma saukhyānām vardhanī kula sampadām ।<br>Padavī pūrva puṇyānām likhyate janma patrikā ॥',
      dayFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      son: 'son', daughter: 'daughter', child: 'child', lagnaRow: 'Lagna',
      kv: kv(['Name', 'Date of birth', 'Time of birth', 'Place of birth', 'Lagna', 'Rasi', 'Nakshatra', 'Pada', 'Gothram', 'Ghatis from sunrise', 'Sunrise', 'Ayanamsa']),
      rasi: 'Rasi', amsam: 'Navamsa', grahaNilai: 'Planetary positions at birth', dasaIruppu: 'Dasa balance at birth', dasaTitle: 'Vimshottari Mahadasas',
      th: ['Planet', 'Rasi', 'Degree', 'Nakshatra', 'Pada', 'Navamsa', 'Status'], dth: ['Dasa', 'From', 'To'],
      panch: 'Panchangam at birth', astrologer: 'Astrologer’s signature', date: 'Date', subham: 'Subham',
      blessing: 'Sarve janāḥ sukhino bhavantu', note: 'Lahiri ayanamsa · Drik ganita · subajathagam.in',
      dasaLine: (lord, y, m, d) => `<b>${lord}</b> dasa balance: <b>${y}</b> years <b>${m}</b> months <b>${d}</b> days`,
      prose: x => `Svasti Śrī. ${x.tam ? `In the Tamil year <b>${x.tam.year}</b>, month of <b>${x.tam.month}</b>, day <b>${x.tam.tdate}</b>` : `On <b>${x.cal}</b>`} (${x.gdate}), on <b>${x.day}</b>, in ${x.paksha} <b>${x.tithi}</b> tithi, <b>${x.star}</b> nakshatra pada <b>${x.pada}</b>, <b>${x.yoga}</b> yoga and <b>${x.karana}</b> karana, at <b>${x.naz}</b> ghatis after sunrise (<b>${x.time}</b>), at <b>${x.place}</b>, in <b>${x.lagna}</b> lagna and <b>${x.rasi}</b> rasi, was born <b>${x.name}</b>${x.parents ? `, ${x.parents}` : ''}.`,
      parents: (f, m, rel) => f && m ? `${rel} of Sri <b>${f}</b> and Smt. <b>${m}</b>` : f ? `${rel} of Sri <b>${f}</b>` : m ? `${rel} of Smt. <b>${m}</b>` : ''
    }
  };
  // English print wording follows the chosen tradition
  const EN_TRAD = {
    ta: { invo: 'Sri Vinayagar Thunai', title: 'Janana Jathagam', navaT: 'Navagraha Thunai', note: 'Lahiri ayanamsa · Thirukanitha · subajathagam.in' },
    ml: { invo: 'Harih Sri Ganapataye Namah · Avighnamastu', title: 'Jathakam', navaT: 'Navagrahas' },
    te: { invo: 'Sri Ganeshaya Namah · Srirastu Shubhamastu Avighnamastu', title: 'Janma Patrika', navaT: 'Navagraha Stuti' },
    kn: { invo: 'Sri Ganeshaya Namah · Sri Gurubhyo Namah', title: 'Janma Kundali', navaT: 'Navagraha Stuti' },
    hi: { invo: '॥ Shri Ganeshaya Namah ॥', title: 'Janma Kundali', navaT: 'Navagraha' }
  };

  // ---------- print themes (by tradition) and sacred symbols (by script) ----------
  const LAMP = `<svg width="15mm" height="22mm" viewBox="0 0 60 88" aria-hidden="true">
  <defs><radialGradient id="fl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#fff7c2"/><stop offset=".45" stop-color="#ffc233"/><stop offset="1" stop-color="#e2461b"/></radialGradient>
  <linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#9a6a12"/><stop offset=".5" stop-color="#f1cf6a"/><stop offset="1" stop-color="#9a6a12"/></linearGradient></defs>
  <ellipse cx="30" cy="13" rx="10" ry="12" fill="#ffd966" opacity=".35"/>
  <path d="M30 2 C35 10 36 16 30 22 C24 16 25 10 30 2Z" fill="url(#fl)"/>
  <path d="M12 26 Q30 36 48 26 Q46 33 30 34 Q14 33 12 26Z" fill="url(#br)"/>
  <rect x="27" y="34" width="6" height="34" rx="2" fill="url(#br)"/>
  <circle cx="30" cy="44" r="4.5" fill="url(#br)"/><circle cx="30" cy="57" r="3.5" fill="url(#br)"/>
  <path d="M14 82 Q30 64 46 82Z" fill="url(#br)"/><rect x="10" y="81" width="40" height="5" rx="2" fill="url(#br)"/>
</svg>`;
  // Kerala nilavilakku: tall brass lamp, several wicks
  const NILA = `<svg width="15mm" height="23mm" viewBox="0 0 60 92" aria-hidden="true">
  <defs><radialGradient id="nfl" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#fff7c2"/><stop offset=".45" stop-color="#ffc233"/><stop offset="1" stop-color="#e2461b"/></radialGradient>
  <linearGradient id="nbr" x1="0" x2="1"><stop offset="0" stop-color="#8a5c0c"/><stop offset=".5" stop-color="#f3d77a"/><stop offset="1" stop-color="#8a5c0c"/></linearGradient></defs>
  <ellipse cx="30" cy="12" rx="22" ry="9" fill="#ffd966" opacity=".28"/>
  <path d="M30 2 C33 7 34 11 30 15 C26 11 27 7 30 2Z" fill="url(#nfl)"/>
  <path d="M14 7 C17 11 17 14 14 17 C11 14 11 11 14 7Z" fill="url(#nfl)"/><path d="M46 7 C49 11 49 14 46 17 C43 14 43 11 46 7Z" fill="url(#nfl)"/>
  <path d="M6 17 Q30 28 54 17 Q52 25 30 26 Q8 25 6 17Z" fill="url(#nbr)"/>
  <path d="M27 6 L30 0 L33 6Z" fill="url(#nbr)" opacity=".0"/>
  <rect x="27.5" y="26" width="5" height="50" rx="2" fill="url(#nbr)"/>
  <circle cx="30" cy="36" r="4" fill="url(#nbr)"/><ellipse cx="30" cy="50" rx="6" ry="3" fill="url(#nbr)"/><circle cx="30" cy="63" r="3.5" fill="url(#nbr)"/>
  <path d="M12 88 Q30 70 48 88Z" fill="url(#nbr)"/><rect x="8" y="87" width="44" height="4.5" rx="2" fill="url(#nbr)"/>
</svg>`;
  // Purna kalasha: brass pot, mango leaves, coconut
  const KALASH = `<svg width="15mm" height="22mm" viewBox="0 0 60 88" aria-hidden="true">
  <defs><linearGradient id="kbr" x1="0" x2="1"><stop offset="0" stop-color="#9a6a12"/><stop offset=".5" stop-color="#f1cf6a"/><stop offset="1" stop-color="#9a6a12"/></linearGradient></defs>
  <path d="M30 31 Q20 15 9 17 Q17 28 30 32Z" fill="#2f6b22"/><path d="M30 31 Q40 15 51 17 Q43 28 30 32Z" fill="#2f6b22"/>
  <path d="M30 32 Q15 23 4 30 Q17 36 30 33Z" fill="#3f8a2e"/><path d="M30 32 Q45 23 56 30 Q43 36 30 33Z" fill="#3f8a2e"/>
  <ellipse cx="30" cy="20" rx="9" ry="11" fill="#8a5a2b"/><path d="M24 14 Q30 10 36 14" stroke="#6b4420" stroke-width="1.2" fill="none"/>
  <path d="M30 9 Q33 4 30 1 Q27 4 30 9Z" fill="#6b4420"/>
  <path d="M21 33 h18 l-1.5 5 Q52 45 50 61 Q48 78 30 80 Q12 78 10 61 Q8 45 22.5 38Z" fill="url(#kbr)"/>
  <path d="M12 54 Q30 61 48 54" stroke="#c1121f" stroke-width="2.2" fill="none"/>
  <circle cx="30" cy="67" r="3.2" fill="#c1121f"/><circle cx="21" cy="64" r="1.6" fill="#f0b91e"/><circle cx="39" cy="64" r="1.6" fill="#f0b91e"/>
  <rect x="18" y="80" width="24" height="5" rx="2" fill="url(#kbr)"/>
</svg>`;
  const SWASTIK = `<svg width="12mm" height="12mm" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#c1121f" stroke-width="3.4" fill="none" stroke-linecap="square"><path d="M20 6v28M6 20h28M20 6h12M34 20v12M20 34H8M6 20V8"/></g><g fill="#c1121f"><circle cx="13" cy="13" r="2.2"/><circle cx="27" cy="13" r="2.2"/><circle cx="13" cy="27" r="2.2"/><circle cx="27" cy="27" r="2.2"/></g></svg>`;
  // symbols follow the script of the text; English follows the tradition
  const SYM = {
    ta: { top: 'உ', om: 'ௐ', side: LAMP },
    ml: { top: 'ശ്രീ', om: 'ഓം', side: NILA },
    te: { top: 'శ్రీ', om: 'ఓం', side: KALASH },
    kn: { top: 'ಶ್ರೀ', om: 'ಓಂ', side: KALASH },
    hi: { top: SWASTIK, om: 'ॐ', side: KALASH, svgTop: true }
  };

  root.SJC = { LANGS, TRADS, PANCH_HOME, POPULAR, NAT_IDX, COUNTRY, STATES, JT, EN_TRAD, SYM, LAMP };
})(typeof window !== 'undefined' ? window : globalThis);

