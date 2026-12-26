# Sharp cluster floor, exact consecutive interval maxima and sum-killer ladders

Transfer 501, final index 4212 Death-star S58h [source](https://github.com/eliottcassidy2000/math/commit/2039426ac14e22ca8a8114d2d5c08468beeabe97), whose elementary floor m/(2H) is valid but not sharp. Related prior [Pandey, On the Lonely Runner Conjecture (2010), Thm.3.1](https://mbpapers.math.cas.cz/full/135/1/mb135_1_6.pdf) gives the AP lower bound, specializing to m/(m+H) at common difference one. We provide a self-contained matching upper bound for intervals and an exact multiple-of-sum killer law, without claiming priority. The [period versus cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) guides the distinction between actual maxima and scalar height.

## All clusters: stronger floor

For every speed set V with minimum m and maximum H, t=1/(m+H) gives all phases in [m/(m+H),H/(m+H)], so

    M(V)>=m/(m+H)=1/(1+rho).

Thus M<1/13 requires H/m>12, not merely >6.5. At ratio<=12 the strict-interior AP-extraction candidate is excluded. This says nothing about the spread branch.

## Consecutive block: exact value and maximizing times

Let I={m,m+1,...,H}, 2<=m<H and q=m+H. Then M(I)=m/q and precisely t=1/q and 1−1/q maximize modulo one.

For H<2m−1, the lower bound h0=m/q>1/3. Restrict t to [0,1/2] by reflection. If min>=h0, consecutive phases cannot wrap: a wrap between v and v+1 when both lie in [h0,1−h0] requires t>=2h0>1/2. Hence all v t, m<=v<=H, have the same integer part b>=0. The inequalities mt−b>=h0 and b+1−Ht>=h0 give (H−m)b<=m−q h0=0; thus b=0 and t=1/q.

For H>=2m−1, use the Farey fractions of order H. Every denominator d<=H has some multiple in I, the smallest being k_d=d ceil(m/d). For adjacent Farey fractions a/d<b/e with bc? the determinant is b*d-a*e=1 and d+e>H; their gap is 1/(de). At any time between these fractions the minimum is at most the lower of the two endpoint distance functions k_d(t−a/d), k_e(b/e−t). Their equioscillation height is

    k_d k_e/(de(k_d+k_e)).

If both denominators are >=m this is 1/(d+e)<=1/(H+1)<m/q, since m>1. Both cannot be <m. If d<m<=e, write r=ceil(m/d), and assume d>=2. The bound is r/(rd+e) and e>=H−d+1. Comparing with m/q gives

    m(rd+e)-r(m+H) >= H(m-r)+m(d-1)(r-1)>0.

So only the two Farey boundary cells with denominator 1 can attain the lower bound. They are [0,1/H] and [1−1/H,1]. On the first the exact min is min(mt,1−Ht), maximized at 1/q; reflection supplies the other. For m=1 the usual first-H consecutive speeds instead have all reduced fractions a/(H+1) as maximizing times, because Farey cells with d+e=H+1 attain 1/(H+1).

## Exact one-killer refinement

For m>=2, H>m and any integer k>=1, adjoin w=kq=k(m+H). Then

    M(I union {w})=m k/(kq+m),
    argmax mod 1={ k/(kq+m), 1−k/(kq+m) }.

At t*=k/(kq+m) in (0,1/q), the core min is mt and wt*=k−mk/(kq+m); both the killer and minimum core speed attain the displayed value. It is >=m/(H+2m), with equality at k=1.

When H>=2m−1, every interior Farey cell of the preceding proof actually has its two-endpoint bound STRICTLY below m/(H+2m). If d,e>=m, compare 1/(H+1)<m/(H+2m) using (m−1)H>m. If 2<=d<m, r=ceil(m/d), then

    m(rd+e)-r(H+2m) >= H(m-r)+m[(r-1)(d-2)-1]>0.

For d=2 the last bracket is -1 and H>m with m−r>=1. For d>=3 and r>=2 the bracket is nonnegative. Thus only boundary cells matter. In the first cell use delta=|t−1/q|. Since w/q=k integral, ||wt||<=w delta; the core min drops from m/q with slope m on the left and H on the right. The left side's equioscillation is the claimed value, strictly higher than the right side's. Equality forces the claimed t*. The inequality ||wt||<=w delta is exact at t*, since the predicted height is below1/2. Reflect.

If H<2m−1, the proposed value is >=m/(H+2m)>1/4. For any competing t attaining at least this value, consecutive phases cannot wrap, by the same inequality t>=2h at a wrap. Thus all v t have a common integer part b>=0 and their min equals the tent min(mt−b,b+1−Ht). This has center t_b=(2b+1)/q and height h_b=(m−b(H−m))/q<=m/q. Crucially w t_b is integral for EVERY b, not just b=0. The same two-slope argument bounds the killed tent by h_b w/(w+m)<=m k/(kq+m), with equality only b=0 and its left side. This handles all near-cluster alternate local maxima without enumerating them.

## Consequences and numeric connection

For the owner's consecutive pairs {3,4}, {10,11}, {31,32}, set H=m+1. Their denominators q=2m+1 are exactly 7,21,63, and heights m/q=1/2−1/(2q). Adjoin the single sum-speed w=q. The exact new height is m/(q+m)=m/(3m+1), thus respectively 3/10,10/31,31/94. The next denominator IS the next first member of the pairs under m->3m+1; q triples at each step. This is an actual interval-loneliness construction for the numerical ladder, not a claim that the Collatz map converges or that one is iterating these speed sets by Collatz. Their one-killer maximizing time is exactly the reciprocal of the next first member and its reflection.

For m=1, the known deep-well theorem [pass497](https://github.com/eliottcassidy2000/each-problem/commit/9d7499fea79f9b2f3b63b29a278ca6f21efc636b) treats k>=2. Our new theorem extends to every shifted consecutive interval m>=2 and k>=1. The exact marked maximizing pair also permits the height-preserving extension compiler of [pass498](https://github.com/eliottcassidy2000/each-problem/commit/d5e6e161acd97e1107a5542d01e1a5c724ba0c13).

## Exact replay

The pair-sum maximum evaluator compares all numerator candidates exactly. For the base intervals m=1..30, H=m+1..70 it confirms 1,635 cases and 5,960,750 rational candidate comparisons, including every maximizing time. For one-killer intervals m=2..15,H=m+1..35,k=1..5 it checks 1,855 cases and 5,150,320 comparisons, including the two reflected maximizing times. The analytic proof is independent of these finite bounds.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let ct=0,times=0;
for(let m=1;m<=30;m++)for(let H=m+1;H<=70;H++){
 let expect=m+H,T=new Set;
 for(let q=2*m;q<=2*H;q++)for(let a=1;a<q;a++){let d=q;
 for(let v=m;v<=H;v++){let r=v*a%q;d=Math.min(d,r,q-r);if(d*expect<m*q)break;}
 if(d*expect>m*q)throw Error("base height");
 if(d*expect===m*q){let g=gcd(a,q);T.add([a/g,q/g].join("/"))}times++;
 }
 let E=m===1?Array.from({length:H},(_,i)=>i+1).filter(a=>gcd(a,H+1)===1).map(a=>a+"/"+(H+1)):
 ["1/"+(m+H),(m+H-1)+"/"+(m+H)];
 if(T.size!==E.length||E.some(x=>!T.has(x)))throw Error("base times");ct++;
}
if(ct!==1635||times!==5960750)throw Error("base census");
let cases=0,times2=0;
for(let m=2;m<=15;m++)for(let H=m+1;H<=35;H++)for(let k=1;k<=5;k++){
 let q=m+H,w=k*q,V=Array.from({length:H-m+1},(_,i)=>m+i).concat(w),
 num=m*k,den=k*q+m,qs=new Set(),T=new Set;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++)qs.add(V[i]+V[j]);
 for(let D of qs)for(let a=1;a<D;a++){let val=D;
 for(let v of V){let r=v*a%D;val=Math.min(val,r,D-r);if(val*den<num*D)break;}
 if(val*den>num*D)throw Error("killer height");
 if(val*den===num*D){let g=gcd(a,D);T.add([a/g,D/g].join("/"))}times2++}
 let g=gcd(k,den),e=[(k/g)+"/"+(den/g),((den-k)/g)+"/"+(den/g)];
 if(T.size!==2||e.some(x=>!T.has(x)))throw Error("killer times");cases++;
}
if(cases!==1855||times2!==5150320)throw Error("killer census");
console.log({ct,times,cases,times2});
```

Historical lenses: [S58h cluster bound](https://github.com/eliottcassidy2000/math/commit/2039426ac14e22ca8a8114d2d5c08468beeabe97), [S58e maximizer mark](https://github.com/eliottcassidy2000/math/commit/1c9ddc42239a7b4632218573a7d06e892b9db482), [Klein's original equioscillation ladder](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/07-reflections/why-the-covering-minimum-is-14-over-183.md). The peer's [harmonic interval cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f6ac07f87d902ab7c839d509a039aa5829991476) is a complementary one-extra result retaining different endpoints. The spread, fragmented non-AP covering core and full LRC remain open.
