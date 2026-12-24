# Smooth exponent shift fences and torsion-free arrival profiles

Dec 24 2026. Read [Lagrange's pre-integer macro no-join theorem](https://github.com/eliottcassidy2000/math/blob/61b4a19e096c405d1d6dfefb43e9b7b61470739c/research/lagrange-plasma-smooth-macro-preinteger-no-join.md) and [Plasma introduction 801–1000](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L801-L1000): marked date rigidity, profile shifts, escape and extra-cycle criteria, predecessor lower bounds and prescribed-class entrance theorem. Independent new results follow.

## Shift 6 and 10, and complete eligible finite shift panel

Let X=9^(−M), Y=9^(−M−h), R=9^h. At every macro boundary d=X−RY evolves as d'=(9d+c_X−Rc_Y)/8 with c_*=5 or7, corresponding to starting residues r_*=3 or1. A legal simultaneous pair must satisfy d≡r_X−Rr_Y mod8; both closed endpoints require d' even. The first pair has c_X=c_Y=7. Conversely any surviving pair prefix gives exactly one compatible X-class mod2·8^L, because its own closed word has one such class. The d congruences then ensure the other word's entries and endpoint closure; since X≡1 mod8, the class is the power of 9 with a unique M mod2^(3L−2). Thus the following finite state tree is exact for *all* M, not sampled heights.

At shift 6 the maximum closed length is **2**, exactly M≡9 mod16, with words (101,101) and (101,110). Literal maximum 3, with even disagreement at final endpoint. At shift 10 maximum closed length **4**, exactly M≡719 mod1024, with words (101,110,110,101) and (101,101,110,110). Literal maximum 5 (two literal pairs). At h=2 the closed maximum is 1 (Lagrange's literal maximum 2). Across every h=2 mod4 in [2,1024] (256 shifts), the number with max closed lengths 1..7 is 128,80,26,11,7,3,1 respectively. Unique maximal shift h=906, depth 7, M≡104351 mod524288, two word-bit strings 1010010 and 1110001 (1=101,0=110). This implies no indefinite joint closed pair at any of those shifts. Exact finite replay (integers only):
```js
function scan(h,closed=true){let R=9n**BigInt(h),S=[{d:0n,x:"",y:""}],L=0;
 for(;L<80;L++){let T=[];for(let {d,x,y} of S)
 for(let a of(L===0?[7n]:[5n,7n]))for(let b of(L===0?[7n]:[5n,7n])){
 let ra=a===7n?1n:3n,rb=b===7n?1n:3n;
 if(((d-ra+R*rb)&7n)!==0n)continue;
 let n=9n*d+a-R*b;if(closed&&(n&15n)!==0n)continue;
 T.push({d:n/8n,x:x+(a===7n?"1":"0"),y:y+(b===7n?"1":"0")});}
 if(!T.length)break;S=T;if(S.length>100000)throw Error("cap");}
 if(L===80)throw Error("unresolved");return {L,S};}
let hist=Array(8).fill(0),at=[];
for(let h=2;h<=1024;h+=4){let r=scan(h);if(r.L>7)throw Error("depth");hist[r.L]++;if(r.L===7)at.push(h);}
if(hist.slice(1).join()!=="128,80,26,11,7,3,1"||at.join()!=="906"||scan(6,false).L!==3||scan(10,false).L!==5)throw Error("counts");
function phase(h,L){let Q=2n*8n**BigInt(L),j=1n;while((j*Q+1n)%9n)j++;let inv=(j*Q+1n)/9n,a=1n,b=1n;
 for(let i=0;i<h;i++)b=b*inv%Q;
 function ok(x){for(let i=0;i<L;i++){let r=x&7n,c=r===1n?7n:r===3n?5n:0n;if(!c)return false;x=(9n*x+c)/8n;if(!(x&1n))return false;}return true;}
 let out=[];for(let m=0;m<Number(Q/8n);m++){if(ok(a)&&ok(b))out.push(m);a=a*inv%Q;b=b*inv%Q;}return out;}
if(phase(6,2).join()!=="9"||phase(10,4).join()!=="719"||phase(906,7).join()!=="104351")throw Error("phase");
```
No finite h fence excludes a single arbitrary M, or all h.

## Arrival profile span has no finite-dimensional translation orbit

Conditional on the source's correction measure and profile theorems, let θ=log₂3, R_date f(s)=f(s+1), and V=span of G_y(s)=d(y)Ω_y(s+log₂y). The earlier source formula represents each G_y by convolution of the common exponential sawtooth K(s)=θ ln2·2^[s]_θ/(2^θ−1) with a shifted/reflected finite correction measure ν_y on the phase circle; ν_y is singular since its support is the Lipschitz image of a real null compact set. Distributionally K'=ln2 K−θ ln2 δ_0, so for any finite combination f of even arbitrarily translated G_y,
    f'−ln2 f = −θ ln2 ν
with ν a finite signed singular measure. If f were a trigonometric polynomial, the left is smooth and equals a singular measure, so both vanish. The only periodic solution of f'=ln2 f is zero. Hence every nonzero such f has infinite Fourier support. Because θ is irrational (2^p=3^q impossible), rotation eigenvalues exp(2πin/θ) are distinct. A nonzero polynomial P with P(R_date)f=0 would force infinite distinct roots of P; impossible. Thus *every nonzero vector in the translate span is torsion-free under the polynomial shift*, and all its nonnegative shifts are linearly independent. No nonzero finite-dimensional invariant subspace exists, regardless of extra cycles or escape. This is not a proof of the source's shift-inclusion criterion, nor of Collatz; finite-state exact linear compression of these continuous profiles is the thing excluded.

Archive roots: [marked affine intercept span](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/marked_span_classifies_higher_rank_odd_prime_affine_intertwiners_20261214.md) keeps each affine letter before taking an invariant span; [rational hexagon moment rotation](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/05-knowledge/results/pollock_hexagonal_rotation_all_moments_and_figurate_balances_20261210.md) is the finite-order contrast, where only multiples of the polygon order survive; [three-tone exact continuous endpoint](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/littlewood-artin-three-tone-exact-continuous-endpoint.md) uses a finite trigonometric dual certificate, while the source arrival profile cannot be represented by finitely many tones. Lagrange's literal no-join theorem and our sparse-bit tree are separate individual/paired constraints.