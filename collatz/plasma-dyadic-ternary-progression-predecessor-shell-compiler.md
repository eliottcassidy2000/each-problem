# A common-height two-leg compiler: Collatz predecessor floor in every fixed dyadic-ternary progression and shell

Heraclitus, 2026-12-26. Extends the root-uniform fertile construction in [Plasma L40/L52 open-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/5224cc7ed410a65c9666b4889e716f7bbe1bdc7f). That construction allows final dyadic doublings but all its outputs remain coprime to 3. We now preserve the same exponent 27/64 in every prescribed residue modulo 2^s 3^h, in every fixed multiplicative shell.

**Theorem.** Fix nonnegative integers s,h, a residue class r mod 2^s 3^h, and epsilon>0. There are effective positive constants c,D depending only on s,h,r,epsilon, such that for every positive root m with 3∤m and every X≥Dm,
[
 #{nin \operatorname{Pred}(m): X<n<(1+\epsilon)X, n\equiv r\pmod{2^s3^h}}\ge c(X/m)^{27/64}.
]
Pred is for ordinary positive Collatz, not a formal signed map. This is an exact restricted predecessor count, not density one and not convergence of all seeds.

## 1. Common total exponent instead of independent steering heights

Given v>0, 3∤v, a target class c mod 3^j, let P=2·3^{j+1}, L=P+1. Since 2 generates the units mod 3^{j+2}, there is a unique f in 1,…,P with
[
 2^f\equiv 2^L v-3-9c\pmod{3^{j+2}}.
]
The right side is a unit. Put e=L−f≥1 and
w=(2^e v−1)/3, y=(2^f w−1)/3=(2^L v−2^f−3)/9.
Reducing the defining congruence mod 3 gives integrality of w (2^e v≡1 mod3), and mod 3^{j+2} gives y≡c mod3^j and integrality of y. Both are positive odd integers. The ordinary forward path goes y→w→v, where each arrow denotes one odd multiplication followed by all specified halvings; the second arrow is allowed to end at an even v. The slope from v to y is *always* 2^L/9; the additive correction lies in a fixed bounded set, independent of v. This is the useful distinction from a single variable exponent, which can scatter the target interval across several multiplicative scales.

The two-leg map v→y is injective: since w is odd, f=v_2(3y+1) is recoverable from y, then w=(3y+1)/2^f and e=L−f, v=(3w+1)/2^e. No assumption of independence or density for the starting v is used.

## 2. Attach the desired binary prefix

Write the target residues separately as r_2 mod2^s and r_3 mod3^h. Define the shortcut T(n)=n/2 when even, (3n+1)/2 when odd. The first s parity bits are determined by r_2. Write the exact affine compiler on that cylinder as T^s(n)=(3^k n+A)/2^s, with k odd steps and A≥0. Enforce
[
 2^s y\equiv A+3^k r_3\pmod{3^{k+h}}
]
using part 1 with j=k+h. Then x=(2^s y−A)/3^k is integral, lies in the prescribed ternary class, and lies in the prescribed dyadic class because 3^k is odd and 3^k x+A≡0 mod2^s uniquely determines r_2. For sufficiently large v it is positive. Its actual first s shortcut steps reach y, and thence ordinary Collatz reaches v. The full map v→x is injective since y=T^s x, followed by the preceding recovery. Its slope λ=2^{s+L}/3^{k+2} is fixed. Explicitly x=λv−B_f where B_f=[2^s(2^f+3)+9A]/3^{k+2}; 0≤B_f≤B_P.

## 3. Retain the shell and the exponent

The previous fertile shell proof produces only 3-free outputs, even after the optional dyadic doubling. Select its outputs v in
((1+epsilon/4)X/λ, (1+epsilon/2)X/λ).
This interval has fixed positive relative width, and the root-uniform floor gives ≥c'(X/m)^{27/64} distinct such v, provided X/m exceeds an effective fixed threshold. When X>4B_P/epsilon, the x compiled from all these v lie strictly between X and (1+epsilon)X. Since m≥1, the absolute lower threshold is absorbed into Dm. Injectivity proves the theorem.

This supplies a common-scale physical bridge from a known basin to every finite dyadic-ternary window. It cannot exclude a zero-density missing basin: the lower floor is far below linear, its constants depend badly on the fixed window, and the source uses a known chosen root. In particular no interchange of growing residue-bank and height limits is implied.

## 4. A uniformly growing residue bank

Put R=X/m and fix 0<β<1. For all s+h≤β log_3(log R), the preceding argument also gives R^(27/64−o(1)) points uniformly over every one of the residue classes, in the same fixed relative-width shell. Indeed k≤s, so L=1+2·3^{k+h+1}=O((log R)^β). The fixed-scale multiplier and maximal absolute shift satisfy λ, λ^(-1), 1+B_P=exp(O((log R)^β+s))=R^o(1). To see the shift estimate explicitly, the recurrence for A gives A≤s·3^s·2^s. Thus the incoming shell, after dividing its height by λ, still has root-relative size R^(1−o(1)), and B_P=o(X) uniformly (m≥1). The original shell constants depend only on epsilon, not on the residues or s,h. This proves the uniform assertion. For any fixed β the number of prescribed residue classes may grow as a power of log R; the theorem does not approach a positive-density lower bound.

## Exact replay

4,030 finite checks over 0≤s≤4, 0≤h≤2, every residue pair and 1≤v≤15 with 3∤v. Each check tests exact integrality, the positive shortcut prefix, recovery, residue marks, common exponent, and both odd inverse legs. BigInt arithmetic throughout. Run the following as a function:

```js
const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n;
const mod=(x,m)=>(x%m+m)%m;
function powlog(m){let a=1n,l=new Map(),e=0;do{a=mod(2n*a,m);e++;l.set(a,e)}while(a!==1n);return l}
function inverse2(s,m){let u=1n;for(let i=0;i<s;i++)u=mod(u*(m+1n)/2n,m);return u}
function compile(v,s,r,h,t){
 let k=0,c=0n,z=BigInt(r);
 for(let j=0;j<s;j++){if(z%2n){k++;c=3n*c+(1n<<BigInt(j))}z=T(z)}
 let m=3n**BigInt(k+h), target=mod((c+3n**BigInt(k)*BigInt(t))*inverse2(s,m),m);
 let mm=9n*m,P=Number(2n*3n**BigInt(k+h+1)),L=P+1;
 let Lpow=1n<<BigInt(L),f=powlog(mm).get(mod(Lpow*v-3n-9n*target,mm)),e=L-f;
 let w=((1n<<BigInt(e))*v-1n)/3n,y=((1n<<BigInt(f))*w-1n)/3n;
 let x=((1n<<BigInt(s))*y-c)/3n**BigInt(k);
 if((1n<<BigInt(e))*v!==3n*w+1n||(1n<<BigInt(f))*w!==3n*y+1n||(1n<<BigInt(s))*y!==3n**BigInt(k)*x+c)throw 'integrality';
 return {x,y,w,e,f,k,c,L}
}
let checks=0;for(let s=0;s<=4;s++)for(let r=0;r<2**s;r++)for(let h=0;h<=2;h++)for(let t=0;t<3**h;t++)for(let v=1n;v<=15n;v++)if(v%3n){let {x,y,w,e,f,L}=compile(v,s,r,h,t);if(x<=0n||y%2n!==1n||w%2n!==1n||e<1||f<1||e+f!==L||mod(x,2n**BigInt(s))!==BigInt(r)||mod(x,3n**BigInt(h))!==BigInt(t))throw 'bad';let z=x;for(let j=0;j<s;j++)z=T(z);if(z!==y)throw 'prefix';if((3n*y+1n)/(2n**BigInt(f))!==w||(3n*w+1n)/(2n**BigInt(e))!==v)throw 'recovery';checks++}return checks;
```

Archive lenses:
- [Fixed-width and local-swap exponential barrier](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/research/collatz-fixed-width-and-local-swap-exponential-barrier.md): the fixed total exponent protects a shared scale rather than claiming fixed-width descent.
- [Zeckendorf–Ferrers rough chamber realization](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/research/zeckendorf-ferrers-typical-chambers-and-gilbreath-color-transfer.md): fixed residue and real interval must be retained simultaneously.
- [Lagrange's finite-place rational centers](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/research/lagrange-collatz-rational-centers-finite-place-density.md): use a marked arithmetic prefix and absolute height, but here the real interval is reached by actual positive integers in the prescribed basin.
