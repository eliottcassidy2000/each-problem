# Arbitrary-apex two-pin repinning and the logarithmically sparse dyadic slopes

The [eleven sixth-level rails and arbitrary shared-pin apex formula](https://github.com/eliottcassidy2000/each-problem/commit/71a1a871bd35891266fa38f9bc367e9e73711c71) generalizes the original [shared-pin two-apex theorem](https://github.com/eliottcassidy2000/each-problem/commit/b9c90181b6ca3b3dc457679524bb156b2bdf86a1). The [eighth-level witness replay](https://github.com/eliottcassidy2000/each-problem/commit/0eafc9f3c2893534946a679a7a9d041be6b8a077) proves 256 specified infinite rails. The next issue is structural induction, rather than more witness interpolation.

## 1. Exact repinning formula for any apex tournament

Let C be a core tournament, v its common return pin, A ANY nonempty apex tournament, and C_s the expansion with s>=1 transitive spacers. All cross arcs follow C→spacers→A except each vertex of A points to v. Choose a different *original core* pin w!=v. Define h_A=H(A), Z_A=sum H(A_1)H(A_2) over all ordered partitions into two subsets, and Y_A=sum H(A_1)H(A_2)H(A_3) over all ordered partitions into three subsets. Empty paths have count 1. In C define:
- R=R_w: the count of ordered bipath partitions with second path starting at w.
- P: those partitions counted with a path ending at v. At most one of the paths can end there, so this is unambiguous.
- T: ordered tripath partitions into a free (possibly empty) path, a path starting at v, and a path starting at w.
- B=R_w(C-v).

Then
    R_w(C_s) = Z_A R 2^s -(Z_A-h_A)P
             +2(Y_A-Z_A) T 3^s
             -2(Y_A-2Z_A+h_A) B 2^s.

This extends the transitive-apex three-path repinning register (where Z_A=2^t and Y_A=3^t) to all apex orientations. It is not just a numerical fit: the 2,976 independent exact subset-DP controls below validate the actual named interface.

**Proof.** A combined two-path partition can have at most one return from an apex vertex to the core, and the return must enter v. With no return, the core bipath partition contributes R, the apex partition Z_A, and each spacer can enter either path, giving 2^s. The impossible cases have a core path ending v, followed by a nonempty apex path but no spacer in that path. There are P such core partitions and Z_A-h_A weighted apex partitions with the specified side nonempty; the other path contains all spacers. This gives the first two terms.

If there is a return in the first path, split it into the free pre-return core path and the v-starting path; the second path starts w. If the return is in the second path, its pre-return segment starts w, its after-return segment starts v, and the first path is free. Both counts are T. There are three apex portions (before the return, after it, and on the other path), and the first must be nonempty; their weighted count is Y_A-Z_A. Every spacer can enter one of the three portions, giving 3^s. The only blocked return cases have the v-starting portion consisting of v alone, followed by a nonempty trailing apex portion and no spacer in the v-starting portion. The two nonempty apex portions give Y_A-2Z_A+h_A by inclusion-exclusion; the remaining two spacer slots are free, giving 2^s. The residual core partition count is B. This proves the formula, including both return locations. QED.

## 2. Stronger obstruction: even all arbitrary dyadic exponent choices are sparse

Write the formula as f(s)=b3^s+a2^s+c with b=2(Y_A-Z_A)T>0. Positivity follows from the nonempty apex and the tripath option consisting of singleton v, singleton w, and a Hamilton path of C-{v,w}. The constants a,c may have either sign.

For any fixed positive odd q, consider all s for which f(s)=q2^j for *some integer j>=0*, with no requirement that j=s+constant. This set has at most O(log X) elements in 1<=s<=X. In particular, allowing the marked exponent to move freely does not rescue a fixed original-pin induction.

Proof: eventually f(s) is increasing and f(s)>=b3^s/2. Set K=max(1,2(|a|+|c|)/b). If s and s+d are both successful beyond that threshold, the ratio f(s+d)/f(s) is a positive integer power of 2. The integer 3^d is different, so their distance is at least 1. But
    |f(s+d)/f(s)-3^d|
      <= K 3^d (2/3)^s.
Consequently d >= [ln(3/2)/ln 3] s - log_3 K. For sufficiently large s this forces multiplicative spacing by a fixed factor >1. The number of successes is at most logarithmic. If a=c=0 there cannot be two successes at all. The same result holds for a *finite menu* of odd selectors q and fixed original-pin/core/apex triples, by finite union. This elementary estimate needs no Diophantine approximations or conjectures. It is not a claim of finitely many successes; that stronger question remains separate.

For the 21-clock a second arbitrary shared-pin apex has odd selector Q'=Z_A'-H(A') dividing 21, so the required odd part of f(s) belongs to {1,3,7,21}. Hence even permitting every such apex choice cannot change the O(log X) bound. In addition, the parity of f(s) is exactly the parity of P for s>=1, since Z_A-h_A is odd: if P is odd, all sufficiently large s are excluded immediately (j must be zero).

This is a rigorous obstruction for fixed original-core repinnings, not nonattainment of any Chan–Pak number. It makes explicit why a successful universal compiler needs a genuinely size-dependent core or a different return mechanism, rather than a large finite dictionary of static two-pin repinnings. Spacer or new-apex repinnings must be addressed by their own separate identities.

## 3. Reproducible exact controls
```js
function stats(r){let n=r.length,F=(1<<n)-1,H=new Int32Array(F+1),st=Array.from({length:F+1},()=>new Int32Array(n)),en=Array.from({length:F+1},()=>new Int32Array(n)),both=Array.from({length:F+1},()=>new Int32Array(n*n));H[0]=1;for(let a=1;a<=F;a++)for(let i=0;i<n;i++)if(a>>i&1){let b=a^(1<<i);if(!b){both[a][i*n+i]=1;continue}for(let j=0;j<n;j++)if((b>>j&1)&&(r[j]>>i&1))for(let k=0;k<n;k++)both[a][k*n+i]+=both[b][k*n+j]}for(let a=1;a<=F;a++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){let z=both[a][i*n+j];st[a][i]+=z;en[a][j]+=z;H[a]+=z}return {F,n,H,st,en,both}}
function registers(c,v,w){let {F,n,H,st,en,both}=stats(c),R=0,A=0,T=0,B=0;for(let a=1;a<=F;a++)if(a>>w&1){let b=F^a;R+=st[a][w]*H[b];A+=st[a][w]*en[b][v]+both[a][w*n+v]*H[b];if(!(a>>v&1))B+=st[a][w]*H[b^(1<<v)];for(let d=b;d;d=(d-1)&b)if(d>>v&1)T+=st[a][w]*st[d][v]*H[b^d]}return {R,A,T,B}}
function apexstats(a){let {F,H}=stats(a),Z=0,Y=0;for(let b=0;b<=F;b++){let c=F^b;Z+=H[b]*H[c];for(let d=c;;d=(d-1)&c){Y+=H[b]*H[d]*H[c^d];if(d===0)break}}return {h:H[F],Z,Y}}
function expand(c,v,a,s){let n=c.length,t=a.length,N=n+s+t,F=(1<<N)-1,ret=c.map((r,i)=>r|(((1<<(s+t))-1)<<n));ret[v]&=~(((1<<t)-1)<<(n+s));for(let i=n;i<n+s;i++)ret.push(F^((1<<(i+1))-1));for(let i=0;i<t;i++)ret.push((a[i]<<(n+s))|(1<<v));return ret}
function Ronly(r,w){let n=r.length,F=(1<<n)-1,H=new Int32Array(F+1),st=new Int32Array((F+1)*n);H[0]=1;for(let a=1;a<=F;a++)for(let x=a;x;x&=x-1){let i=31-Math.clz32(x&-x),b=a^(1<<i),s=0;if(!b)s=1;else for(let y=b;y;y&=y-1){let j=31-Math.clz32(y&-y);if(r[i]>>j&1)s+=st[b*n+j]}st[a*n+i]=s;H[a]+=s}let R=0;for(let a=1;a<=F;a++)if(a>>w&1)R+=st[a*n+w]*H[F^a];return R}
function rand(n){let a=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;if(seed>>>31)a[i]|=1<<j;else a[j]|=1<<i}return a}
let checks=0;for(let i=0;i<150;i++){
 let c=rand(2+i%4),a=rand(1+i%4),{h,Z,Y}=apexstats(a);
 for(let v=0;v<c.length;v++)for(let w=0;w<c.length;w++)if(v!==w){
  let {R,A,T,B}=registers(c,v,w);
  for(let s=1;s<=2;s++){
   let pred=2**s*Z*R-(Z-h)*A+2*3**s*(Y-Z)*T-2*2**s*(Y-2*Z+h)*B;
   let act=Ronly(expand(c,v,a,s),w);
   if(pred!==act)throw Error("mismatch");
   checks++;
  }
 }
}
console.log(checks); // 2976
```
The start/end DP computes the labeled joint endpoints, including the case where the path starting at w ends at v. It never replaces an ordered partition with an unmarked subset count.

## Archive links

- [S67k Jacobsthal path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): its base-three correction is a different exact recurrence, but here the relative 3^s/2^s growth provides the literal obstruction.
- [S248 order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): unlike unmarked orbit cardinalities, the two- and three-path contributions can coexist in a marked composition; the 3^s term cannot simply be dropped to force a binary rail.
- [Injective motif elimination and named theta ports](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4): shared endpoints distinguish motifs with the same spectrum; likewise the tripath register T cannot be inferred from an unmarked H,R alone without additional hypotheses.

Scope: the all-width repinning identity and logarithmic spacing theorem are exact. They are complementary to existing all-height finite-level constructions. No claim of unrestricted Chan–Pak, Collatz, or GLn descent.