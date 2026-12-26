# Exact height-preserving extensions of the AP deep well

Transfer 497, chronological index 4208, Death-star S58d [source](https://github.com/eliottcassidy2000/math/commit/3857e0fc4e1c2433b3d66c3b41609b71ad71a1b9), with the essential [S58e global-versus-local correction](https://github.com/eliottcassidy2000/math/commit/1c9ddc42239a7b4632218573a7d06e892b9db482). Do not assert the tempting no-second-small-gap kernel globally from local optimality. Start with the archive's [equioscillating AP ladder and its corrected scope](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/07-reflections/why-the-covering-minimum-is-14-over-183.md). It identifies the ladder heights; here we prove an all-scale **marked maximizing-time and extension budget**, not AP extraction for arbitrary families. The marked divisor split is the same kind of loss-sensitive operation as the [prime-power beat ledger](https://github.com/eliottcassidy2000/each-problem/commit/6684cb26db77ca1bcd3b8059fe0407bb988172b1); it is not a multiplication of independent probabilities.

## Unique maximizing reflection pair

Let d>=3,m>=2, w=dm and q=w+1. Set V={1,...,d-1,w}. Write M(V)=max_t min_{v in V} ||vt||. Then

    M(V)=m/q, and argmax mod 1={m/q,1-m/q}.

At t=m/q, each core multiple is in [m/q,1-m/q] and w*t=m−m/q, so M>=m/q>1/(d+1).

Take any Farey cell of order d−1 bounded by a/b<c/e, so b,e<=d−1, bc−ae=1, b+e>=d. Throughout the cell the core minimum is bounded by min(bt−a,c−et) (using ||x||<=distance to any integer). That tent has maximum 1/(b+e), attained at (a+c)/(b+e). If b+e>d it cannot reach m/q. Otherwise the cell maximum is 1/d at t*=r/d. Write delta=|t−t*|. Since wt* is integral, the killer has ||wt||<=w delta. The two-end tent is <=1/d−delta. Thus min over all speeds <= min(1/d−delta,w delta), maximum w/[d(w+1)]=m/q. Equality forces delta=1/[d(w+1)] and the appropriate tent slope b or e equal to 1. The only b=1 left endpoint is 0/1, giving mediant 1/d; the only e=1 right endpoint is 1/1, giving (d−1)/d. These give precisely the two displayed reflected times. Farey endpoints of order d−1 themselves have a zero speed and do not maximize.

This is a proof of the known ladder value with a stronger unique-times statement. The boundary m=1 is excluded: there are generally more maximizing phases there.

## All exact height-preserving additions

Any extra positive integer speed v retains M(V) if and only if

    m <= (mv mod q) <= q-m.

For several additions each must satisfy the same condition, since the original family already has just the two reflected maximizers, and their distances are identical. Because gcd(m,q)=1, the permissible residues v form a permutation of the band of q−2m+1 integers. This is sharp and permits infinitely many distinct large additions, but not arbitrary residues.

Now let Cover_N mean every integer 2,...,N divides at least one speed. For a prescribed collection of still-uncovered divisors D, a single new speed can cover every divisor in D while preserving the exact height iff

    q does not divide lcm(D).

Necessity: if q divides the lcm, v is a multiple of q and vanishes at both original maximizing times. Sufficiency: put g=gcd(q,lcm(D))<q. Achievable residues mv modulo q are exactly multiples of g, since m is a unit. For Q=q/g>=2 there is such a residue at least q/3 from zero (take floor(Q/2)g), and m/q<1/d<=1/3. It is in the permissible band, so pick an actual multiple in that residue class and add multiples of lcm(q,lcm(D)) to make it arbitrarily large and distinct.

## Exact minimum number of extra speeds

Factor q into its maximal pairwise coprime prime-power slots f_1,...,f_r. For N>=q no height-preserving Cover_N extension exists, because covering q itself is forbidden. For N<q define D={s:d<=s<=N, s does not divide w}; if D is empty no extra speed is needed.

Otherwise the exact minimum number of extra speeds is

    min_{nonempty S subset {1,...,r}} |S|
        subject to P_S ceil(d/P_S)>N,
    P_S=product_{i in S} f_i.

Proof: every allowed extra speed misses some full prime-power slot (q does not divide the speed); choose one missed slot per speed. Every uncovered divisor must miss at least one of these chosen slots, otherwise it could divide none of the extra speeds. Conversely, for a set of slots such that each missing divisor misses one, assign it to one such slot. The lcm of each assigned subset misses that slot. The construction above realizes one valid speed per chosen slot, with all speeds distinct. Repeated choices can merge; this establishes exact minimality. For nonempty S, P_S>1 and divides q, so any multiple of P_S at least d cannot divide w=q−1. Thus there exists an uncovered divisor divisible by all selected slots iff the first such multiple P_S ceil(d/P_S) is <=N. This gives the criterion.

For N>=2d−2, the test simplifies to P_S>N. Indeed P_S<d implies its least multiple >=d is <=2d−2, and for P_S>=d it is P_S. Therefore just order the slots in decreasing numerical size: the minimal extension count is the first prefix length whose product exceeds N. (If D is empty use zero.) This is a literal finite cutoff in the prime-power ledger. At smaller N the ceiling is important: the largest slot need not be optimal. Example d=9,m=10,q=91,N=13: one addition assigned missing slot7 works because the first multiple >=9 is14, whereas slot13 alone fails.

## Numerical instances

- q=105, d=13,m=8 (body1..12, killer104): M=8/105. At N=24..34 the exact extra-speed budget is two, at 35..104 it is three, and at 105 height preservation becomes impossible. The slots are 7,5,3. This is the same rational 8/105 as the previous [triangle calculation](https://github.com/eliottcassidy2000/each-problem/commit/8cf80b2fb670773efdc0cded9ec6345e5d279260), but the mechanisms are different.
- q=210,d=11,m=19: the slots 7,5,3,2 give two extras for N=20..34, three for 35..104, four for 105..209; impossible at210. So the 105 to210 transition has one actual added slot in this carrier.
- q=169=13²,d=12,m=14: if any divisor is still uncovered and N<169, a single extra speed suffices; impossible at169. The single prime-power slot explains this cutoff rather than the numeral alone.
- q=183=3*61,d=13,m=14: the ladder covering-min founder already covers 2..14; for N>=24 up to60 one extra suffices, for 61..182 two, impossible at183.

This is not a claim about Cover_N where the number of speeds has to remain N−1; the theorem explicitly counts additions and preserves the fixed founder height, which is a different problem.

## Exact checks

1. Enumerate the pair-sum maximizing candidates of the actual founder for d=3..12,m=2..12; 84,480 rational candidate checks, 110 founders, all exactly the two stated maximizing times. A maximum is a collision of an rising and falling piece, possibly of the same speed, so pair sums include them. The analytic Farey proof does not rely on this finite test.
2. For d=3..10,m=2..12, N=d..min(q−1,22) with <=12 uncovered divisors, independently enumerate every subset of D and test actual gcd/lcm feasibility, then solve the set-partition DP. 1,204 instances, 583,214 subgroup feasibility checks, exact agreement with the formula, including the small-N nonmonotone-slot exception.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let c=0,tt=0;for(let d=3;d<=12;d++)for(let m=2;m<=12;m++){
 let w=d*m,q=w+1,V=Array.from({length:d-1},(_,i)=>i+1).concat(w),H=new Set;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let Q=V[i]+V[j];
 for(let p=1;p<Q;p++){let val=Math.min(...V.map(v=>{let r=v*p%Q;return Math.min(r,Q-r)}));
 if(val*q>m*Q)throw Error("height");if(val*q===m*Q){let g=gcd(p,Q);H.add([p/g,Q/g].join(","))}tt++}}
 if(H.size!==2||!H.has([m,q].join(","))||!H.has([q-m,q].join(",")))throw Error("maximizers");c++;
}if(c!==110||tt!==84480)throw Error("census");
function factors(q){let F=[];for(let p=2;p*p<=q;p++)if(q%p===0){
 let f=1;while(q%p===0){f*=p;q/=p}F.push(f)}if(q>1)F.push(q);return F}
let cases=0,queries=0;for(let d=3;d<=10;d++)for(let m=2;m<=12;m++){
 let q=d*m+1,w=q-1,F=factors(q);for(let N=d;N<=Math.min(q-1,22);N++){
 let D=Array.from({length:N-d+1},(_,i)=>i+d).filter(r=>w%r);if(D.length>12)continue;
 let pred=D.length?Infinity:0;for(let bits=1;D.length&&bits<(1<<F.length);bits++){
 let prod=1,c=0;for(let i=0;i<F.length;i++)if(bits&(1<<i)){prod*=F[i];c++;}
 if(Math.ceil(d/prod)*prod>N)pred=Math.min(pred,c)}
 let n=D.length,A=new Uint8Array(1<<n),L=new Uint16Array(1<<n);L[0]=1;
 for(let mask=1;mask<(1<<n);mask++){let i=31-Math.clz32(mask&-mask),v=L[mask^(1<<i)];
 L[mask]=v*gcd(q,D[i])/gcd(v,gcd(q,D[i]));A[mask]=L[mask]!==q;queries++}
 let memo=new Int8Array(1<<n).fill(-1);memo[0]=0;
 function f(mask){if(memo[mask]>=0)return memo[mask];let t=mask&-mask,b=n;
 for(let sub=mask;sub;sub=(sub-1)&mask)if((sub&t)&&A[sub])b=Math.min(b,1+f(mask^sub));
 return memo[mask]=b}
 if(f((1<<n)-1)!==pred)throw Error("extension count");cases++;
}}if(cases!==1204||queries!==583214)throw Error("subset census");console.log({c,tt,cases,queries});
```

Next: global chains with several moving maximizing denominators; the unique founder witness makes this one case easy, but general AP extraction and the strict-interior no-second-gap statement stay open. The [peer's full period norm](https://github.com/eliottcassidy2000/each-problem/commit/06469d326b35ebf305769cf3e9cc73b786c19cee) also separates local cosets from genuine integer-realization height, a methodological analogy only.
