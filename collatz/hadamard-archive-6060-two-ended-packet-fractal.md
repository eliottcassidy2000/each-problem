# Two-ended packet fractal: exact overlap and height tariff

Source: [Snaky/Collatz/elliptic transport filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_collatz_elliptic_transport_filters_20261209/README.md). Adjacent lenses: [physical honeycomb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_nonbacktracking_collatz_lift_20261208/README.md), [19 carry switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_collatz_19_shortest_carry_switch_20261208.md), [integral marked elliptic frame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_tournament_elliptic_marks_20261209/README.md).

Take the inherited two length-24 words P=E^6 O^6 E^12 and Q=O^6 E^18. Set D=2^24, A=3^6, C_P=42560, C_Q=665. Each packet has affine map (Ax+C)/D. For a word w of L packets, indexed i=0,...,L-1, its total offset is B(w)=sum_i A^(L-1-i)D^i C_(w_i). Each word has precisely one legal initial residue x_w modulo D^L: the usual shortcut parity cylinder bijection follows inductively by choosing the next low bit (the slope numerator is odd). Its affine endpoint integrality alone is already equivalent to that residue, because A is odd. Choose x_w in [0,D^L); define y_w=(A^L x_w+B(w))/D^L. Since 0<B(w)/D^L<beta=42560/(D-A)<1, y_w is an integer in [1,A^L] and is the unique positive representative of B(w)/D^L modulo A^L. In particular x_w>0. Every positive lift has endpoints (x_w+t D^L,y_w+t A^L), t>=0.

## Exact opposite-end metrics

The offset gap 41895=665*63 has v2=0 and v3=2. For two different words let i be their first differing index and j their last differing index. In the offset difference, the first term is the unique smallest 2-adic valuation, and the last the unique smallest 3-adic valuation. Therefore
```
v2(x_w-x_v)=24 i,
v3(y_w-y_v)=2+6(L-1-j).
```
No estimate or asymptotic is involved. Both endpoint banks are injective. The dyadic reader of r bits recovers exactly the first a=min(L,ceil(r/24)) packet bits; the ternary reader at precision 3^s recovers exactly the last b=min(L,max(0,ceil((s-2)/6))) packet bits. Here zero precision recovers nothing. Their finite uniform information is a+b bits until a+b=L, and L thereafter; mutual information is max(0,a+b-L). More explicitly their joint incidence matrix is one all-ones rectangle if a+b<=L (every entry has multiplicity 2^(L-a-b)); if a+b>L, it is a disjoint union of 2^(a+b-L) all-ones rectangles indexed by the overlapping bits (each nonzero multiplicity one). This is a literal two-ended gluing rank, not an independently relabeled spectrum. The infinite residue trees from either end have dimensions 1/24 in the 2-adic metric and log(2)/(6 log(3)) in the 3-adic metric: cylinder mass 2^-k and diameter scale D^-k or A^-k, with bounded fixed factors; covering by cylinders and the mass distribution bound agree.

## Exact finite height bound

Let m_L be the smallest of the 2^L endpoint representatives. The least positive start over the bank lies between (m_L-beta)(D/A)^L and m_L(D/A)^L, since the affine relation yields x=(y-B/D^L)(D/A)^L. Also m_L>=m_b for b<=L by suffix consistency. Already m_1=431 instead of 1: the height penalty is over 431-beta times (D/A)^L. The exact table below shows stronger finite suffix penalties; no assertion that m_L tends to infinity follows solely from this table.

|L|m_L|
|---:|---:|
|1|431|
|2|331397|
|3|99849554|
|4|15673741181|
|5|1107036714131|
|6|230580377446706|
|7|418744858320062666|
|8|179437734689071602230|
|9|9541689851899049618384|
|10|11472879415193153916131825|
|11|12657490272765382234376840444|
|12|4866680266984511074209003148673|
|13|3006669614386352119645306238950706|
|14|1879425433667595306672028244791846268|
|15|280476185972677829721735570480144080672|
|16|66417055494776036139641544575923984654220|
|17|19709669829445825369998990580703062842232232|
|18|9159190026103809925567846184628164311559373410|

Replay (BigInt JavaScript, all 524286 addresses through depth 18):
```js
const A=729n,D=2n**24n,C=[42560n,665n];
function inv(a,m){let r=m,s=a%m,x=0n,y=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return(x%m+m)%m}
let lev=[0n],Ap=1n,Dp=1n;
for(let l=1;l<=18;l++){Ap*=A;Dp*=D;let di=inv(Dp,Ap),next=[];
for(let c of lev)for(let k of C)next.push(A*c+(Dp/D)*k);
lev=next;let m=Ap;for(let c of lev){let y=c*di%Ap;if(y<m)m=y;}
console.log(l,m.toString());}
```

The peer's two-sided seam interface (Kaczynski, [eight-coordinate interface](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda)) has an arithmetic analogue: forgetting the outgoing ternary address keeps the whole forward prefix but loses the suffix information; independently increasing odd-prime precision at 7 and 19 cannot supply that lost legality. The graph closure, affine commutator, and end-to-end legal address must remain separate. This is a specific packet theorem, not general Collatz descent or a Maker–Breaker strategy.
