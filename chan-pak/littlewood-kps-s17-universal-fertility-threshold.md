# KPS S17: an all-order fertility bound from the binary insertion-slot law

Status: PROVED probabilistic bound for arbitrary parent boards; exact finite controls. Guarantees high-fertility parents above a stated Hamilton threshold, not all first creators or global genealogy.

Primary source [KPS S17 first-creator generation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first_creator_generation_20261108/PROOF.md), which exhaustively checks order-10 fertility and leaves the next all-order bound open. [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md) provides the exact number of insertion slots on each old Hamilton word. We use those physical named slots, not an independence assumption among the old words.

Let T have n≥2 vertices and H(T)=h. Attach a new vertex v with independent fair orientations x_a=[a→v]. Write M_n=max H over order n. A child with H'>M_n must be a first creator; other children may be first creators too. This criterion is sufficient, not necessary.

## 1. Exact single-word slot distribution

Restrict the attachment bits to any old Hamilton word P=(a_1,...,a_n). The number of legal insertion slots is exactly 1+R_P, R_P=# adjacent transitions 01 in the bit sequence. Indeed v can precede a_1 when its bit is0, follow a_n when its bit is1, or lie between a 10; the identity is the telescoping rise/fall count. Every resulting child path determines its old path by deletion, so the slot count across all h old words injects into child paths. Thus for ANY bit assignment

    H'/h ≥ 1 + R_bar,   R_bar=(1/h)Σ_P R_P.

The variables R_P are highly correlated, but they each have the same exact marginal distribution because every P visits all names once. A uniform n-bit word with k adjacent 01 transitions has binom(n+1,2k+1) possibilities: add fixed initial1 and final0, introducing no extra 01. The resulting sequence has 2k+1 changes, any subset of the n+1 gaps of that odd size determining a unique word. Therefore 2R_P+1 is Bin(n+1,1/2) conditioned on being odd. Its mean is (n+1)/2 and variance (n+1)/4 for n≥2 (differentiate the parity-split binomial polynomial at1; at n+1≥3 the first two derivatives of (1−z)^(n+1) vanish). Consequently

    E R_bar=(n−1)/4,   Var R_bar≤(n+1)/16.

The variance bound is Jensen applied to the square of the average; no covariance signs assumed.

## 2. Universal exponential fertility certificate

For s>0, convexity gives exp(−s·avg R_P)≤avg exp(−s R_P). More conveniently for Z=2R_bar+1, apply Jensen to each 2R_P+1. Its lower-tail moment generating function is bounded by twice the unconditional binomial lower-tail mgf, since conditioning on an event of probability 1/2 can increase any nonnegative expected value by at most factor2:

    E exp(−sZ) ≤ 2 [(1+exp(−s))/2]^(n+1).

If H'≤M_n, then Z≤2M_n/h−1. Put z=(2M_n/h−1)/(n+1). Whenever z<1/2, the exact Chernoff optimization yields

    fraction of attachments that are NOT first creators
      ≤ Pr(H'≤M_n) ≤ min(1,2 exp[−(n+1) D(z||1/2)]),

where D(z||1/2)=z ln(2z)+(1−z)ln(2(1−z)). Derivation: Markov at any s>0 gives the right-hand mgf bound times exp(s(n+1)z); minimize at exp(−s)=z/(1−z). Endpoint z=0 follows by limit. This proves **uniform near-certain fertility** for parents with h≥(4+ε)M_n/n, fixed ε>0 and large n. More explicitly z≤2/(4+ε)+o(1)<1/2, so the nonfertile fraction decays exponentially in n. This is much lower than the deterministic S214 cutoff h≈(2/3)M_n above which every positive birth is fertile.

For a simple finite >half criterion, Cantelli's inequality applied to R_bar gives, if Δ=(n+3)/4−M_n/h>0,

    Pr(H'≤M_n) ≤ ((n+1)/16)/(((n+1)/16)+Δ²).

For completeness, the one-sided variance bound follows by minimizing E[(R_bar−E R_bar−a)²]/(Δ+a)² over a≥0. Thus every parent satisfying

    h > 4 M_n / (n+3−sqrt(n+1))

has strictly more than half of all attachment masks fertile. It need not be a first creator itself. No full-order fertility statement for smaller h follows.

## 3. Independent controls

Every labelled parent through n5 (1,099 boards) and all 33,866 attachment masks; enumerate old Hamilton words literally by permutations, compute their average rise count, and independently count child H by subset DP. Check every slot lower bound and all parent mean/variance identities. For n4, 24 boards qualify under the half criterion, minimum observed fertile fraction≥14/16; for n5, 304 qualify, minimum≥30/32. The small test defines fertile conservatively as H'>M_n, so actual first-creator share can only be larger. No extrapolation from these checks.

```js
function permutations(n){let a=[];function f(w,m){if(!m){a.push(w);return}for(let v=m;v;v&=v-1)f([...w,31-Math.clz32(v&-v)],m^(v&-v))}f([], (1<<n)-1);return a}
function H(adj){let n=adj.length,N=1<<n,dp=new Uint32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let v=adj[i]&~s;v;v&=v-1)dp[(s|(v&-v))*n+31-Math.clz32(v&-v)]+=dp[s*n+i];return dp.slice((N-1)*n).reduce((a,b)=>a+b,0)}
let checks=0,boards=0,stats=[];for(let n=1;n<=5;n++){let es=[],P=permutations(n),rows=[],M=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);for(let mask=0;mask<1<<es.length;mask++){let a=Array(n).fill(0);for(let k=0;k<es.length;k++){let[i,j]=es[k];if(mask>>k&1)a[i]|=1<<j;else a[j]|=1<<i}let hp=P.filter(w=>w.every((v,i)=>!i||a[w[i-1]]>>v&1));let h=hp.length;M=Math.max(M,h);rows.push({a,h,hp})}
let qualifies=0,minFrac=1;for(let{a,h,hp}of rows){let mu=0,s2=0,inf=0;for(let mask=0;mask<1<<n;mask++){let x=0;for(let w of hp)for(let i=0;i+1<n;i++)if(!(mask>>w[i]&1)&&(mask>>w[i+1]&1))x++;let b=a.slice(),v=0;for(let i=0;i<n;i++)if(mask>>i&1)b[i]|=1<<n;else v|=1<<i;b.push(v);let out=H(b);if(out<h+x)throw Error([n,a,mask,out,h,x]);mu+=x/h;s2+=(x/h)**2;if(out<=M)inf++;checks++}
mu/=2**n;s2=s2/2**n-mu**2;if(Math.abs(mu-(n-1)/4)>1e-12||(n>=2&&s2>(n+1)/16+1e-12))throw Error([n,mu,s2]);if(h>4*M/(n+3-Math.sqrt(n+1))){qualifies++;minFrac=Math.min(minFrac,1-inf/2**n);if(inf>=2**(n-1))throw Error("half")}boards++}stats.push([n,M,qualifies,minFrac])}console.log({boards,checks,stats})
```

S17's attachment quadratic, S214's physical shuffle, S221's Rule184/Ferrers clock (the same 01 boundary transitions), and S224's induced retention observer identify a concrete probabilistic route to creator genealogy rather than the census alone. Riemann's S150 mean-height and S151 metagraph relaxation results motivate comparing a named slot variable's concentration against actual spectral birth. The bound applies uniformly only above the stated count threshold; proving fertility for low first creators, the order-12 grammar or global Chan–Pak remains open.
