# Two-sided Collatz middle sites have the same exponent at the known total horizon

2026-12-25. Answers the [two-sided CRT proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798164761027079) using the [merged seven-predecessor chart](https://github.com/eliottcassidy2000/each-problem/commit/7a5799c6b093a847d480ab8fb553e5878352c9cb) and [sharp population theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1).

Let F_h be the set of integer starts having h entire shortcut steps in [X,CX]. Let B_(a,b) be the literal middle sites in that corridor with one actual confined history of length a and a confined future of length b. These definitions count actual vertices, not parity words, and include both endpoint states. For fixed 3<C<9 and a<=c_C X,
```
|F_(a+b)|/7 <= |B_(a,b)| <= |F_(a+b)|.
```
The map x -> T^a x from F_(a+b) is onto B_(a,b): splice any witnessing past to the unique forward orbit. Each fiber consists of at most seven confined predecessors. At C=9 use 42 instead on the short power horizon of the endpoint theorem. The comparison is valid even if a+b exceeds the precision of the dyadic count, so long as the past length is in the inverse theorem's range.

In particular, for h=floor(log2 X-2 log2 log2 X-10) and every split a+b=h, the joint middle count is X^(E(log_3 C-1)+o(1)), uniformly over all splits for 3<C<=9. There is therefore **no exponent gain from choosing a balanced middle at the already-understood total horizon**. A stronger duration bound by this route would need new arithmetic information about longer total horizons, or an obstruction linking different middle sites on the same orbit. The fiber estimate does not rule that out. The finite data below extend to twice the dyadic time, without an asymptotic assertion there.

## Exact CRT with clipping, and why the output is weighted

For each past parity word sigma of length a with k odd steps, the iterates have the affine form (3^(k_j) x+c_j)/2^j. The parity cylinder is a single residue r modulo 2^a. The simultaneous inequalities X<=(3^(k_j)x+c_j)/2^j<=CX cut out one real interval for x. Transport its endpoints to y and intersect the affine cylinder: the past image is one interval clipped to a single residue modulo 3^k, namely (3^k r+c_a)/2^a modulo 3^k. For a future parity word tau of length b the starting constraint is one dyadic residue modulo 2^b in its own interval. CRT gives a single residue modulo 3^k 2^b and the common real interval. Count its integer sites by two floors. Summing over (sigma,tau) yields |F_(a+b)| exactly, since each past word and midpoint recover a unique start, and every start determines its unique future word. The *union* of the CRT outputs is B_(a,b). Their multiplicity at a fixed midpoint is the named backward count (at most seven below nine). Thus an independence calculation involving arbitrary past and future residue sets is not a proof about the union.

## Finite controls

Acyclic induced shortcut graph in each tested [X,8X]. Topological sweeps compute the exact maximum past and future lengths at all sites. Each triple in the last column is (total steps, starts, middle sites), with the past taking the floor of half the total.

    X=2048, max=29: (11,749,535), (16,191,131), (22,34,30)
    X=8192, max=32: (13,1836,1272), (19,356,238), (26,34,29)
    X=32768, max=50: (15,4228,2928), (22,754,498), (30,130,84)
    X=131072, max=48: (17,9876,6808), (25,1275,857), (34,138,97)
    X=262144, max=46: (18,15381,10475), (27,1422,980), (36,122,103)

```js
function census(X,C){
 const n=(C-1)*X+1, next=new Int32Array(n), indeg=new Uint8Array(n),Q=new Int32Array(n), p=new Uint32Array(n),f=new Uint32Array(n);
 for(let i=0;i<n;i++){const x=i+X, y=x%2?(3*x+1)/2:x/2;let j=y-X;if(j<0||j>=n)j=-1;next[i]=j;if(j>=0)indeg[j]++;}
 let h=0,t=0;for(let i=0;i<n;i++)if(!indeg[i])Q[t++]=i;
 for(;h<t;h++){const i=Q[h],j=next[i];if(j>=0){if(p[i]+1>p[j])p[j]=p[i]+1;if(--indeg[j]===0)Q[t++]=j;}}
 if(t<n) throw Error("cycle in tested corridor");
 let max=0;for(let h=n-1;h>=0;h--){let i=Q[h],j=next[i];f[i]=j<0?0:1+f[j];if(f[i]>max)max=f[i];}
 let res=[];for(const total of [Math.log2(X),Math.floor(1.5*Math.log2(X)),2*Math.log2(X)]){let one=0,middle=0;const a=total>>1,b=total-a;for(let i=0;i<n;i++){one+=+(f[i]>=total);middle+=+(p[i]>=a&&f[i]>=b);}if(!(middle<=one&&one<=7*middle))throw Error("count");res.push([total,one,middle]);}
 return [X,max,res];
}for(const k of [11,13,15,17,18]) console.log(census(2**k,8));
```

Archive lenses: the [two-and-three Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests retaining both prime-power marks; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) distinguish all incoming mass from a count of destinations; the [hierarchical clock product](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) motivates checking exactly when two registers can be multiplied. Here CRT factors the moduli but neither creates a product measure on compatible words nor breaks the bounded-fiber identity.
