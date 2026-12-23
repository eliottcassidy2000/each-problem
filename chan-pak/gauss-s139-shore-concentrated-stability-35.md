# S139 — shore-concentrated capacity closes weighted stability at order 35

**Proved, directed rational continuum certificate.** Together with S138's seven orders and the original archive, weighted tournament sharp stability is now proved at orders 3–11 and **every n≥34**. Remaining orders 12–33 are not claimed. No Chan–Pak spectrum conclusion.

Sources: [S139 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S139.md), [S139 tensor/degree combination](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102/concurrent68/PROOF.md), [joint-incidence lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/joint_incidence_clocked_frames_20261102/STABILITY_42.md), [S138 exact seven orders](https://github.com/eliottcassidy2000/each-problem/commit/7594888ecf62c1d921c32bcee9b21e93a2d1432e). We use these proved inputs, including the whole-matching tensor reserve, not an individual Pfaffian bound. No independent external audit claimed.

## The new physical shore law

Use the notation of S138: Δ=H−det(I+A)−|det A|, q_e=p_e(1−p_e), V=Σq_e, R=floor(n/2), greedy descending matching total M, discarded mass D=V−M, w=max q_e, B=expected binary rounded Δ, W=total incident wedge mass, τ=expected cyclic triangles. For n≥4, B≥τ≥W. The archived triangle lemma leaves all three wedges intact and adds a surplus ρ(p) times each other variance when p is the selected matching edge, where ρ(p)=min(min(p,1−p),7/20)−p(1−p).

**Shore-concentration lemma.** For 0<a≤7/20, let h be the number of greedy matching edges with q_i≥a(1−a). Then
```
B >= a D - (n-2h)a²/8.
```
Indeed, all heavy pairs are selected before the light pairs (resolve equal weights consistently). Every discarded edge assigned to a light pair has BOTH endpoints in the n−2h surviving vertices. Otherwise it would have been assigned to a heavy pair first. Split discarded mass as D_h+D_l=D by assigned pair. Heavy assigned wedges and their joint-incidence surplus pay at least a D_h: the selected weight plus surplus is min(alpha,7/20)≥a. On the surviving shore let d_v be degrees in the light-discarded graph. Its internal discarded/discarded wedge sum is (Σ d_v²)/2−Σ q_f². The distinct light-assigned selected/discarded wedges each pay at least q_f² by the greedy order, so together they pay at least 2D_l²/(n−2h). These two payments use disjoint wedge sets, with the heavy surplus on top of W already justified by the triangle lemma. Thus B≥aD_h+2D_l²/(n−2h). Completing the square gives the displayed law. When the shore is empty D_l=0 and the result follows directly. This is stronger than merely choosing an arbitrary partition of the matching slots: it uses the actual greedy timing and the geometric support of the discarded edges.

With t=a(1−a), M≤h w+(R−h)t and hence if w>t,
```
h >= max(0, ceil((M-Rt)/(w-t))).
```
Use the maximum of this bound and the previous lower bounds for B. In particular no budget is added twice. The previous scalar relaxation could nearly attain all its independent bounds simultaneously at n35, but the same matching's low-weight groups cannot spend their charge on vertices already removed.

A second minor strengthening: if the majority orientation contains a directed triangle and u is the minimum majority probability, the cyclic probability is at least u³+(1−u)³, since p q r+(1−p)(1−q)(1−r) is coordinatewise nondecreasing for p,q,r≥1/2. In the transitive-majority branch retain the earlier u² max(0,V−4M) bound. Their minimum is universal.

## Continuum closure

At odd n=35, R=17, κ=4(1−(3/4)^17)/17. Assume V>0 and Δ≤κV. The S138 small-variance argument gives V>1, V≤n/4. The S138 strict concavity exit with M0=3.7 excludes M0≤M<R/4, and M=R/4 gives the fair-pair equality locus. The residual closed box [0,3.7]×[1,35/4]×[1/2,1] is exhausted by the verifier below. It contains the S138 degree, J-capacity, maximum-edge-last and matching-product reserves, plus the new shore-concentration law at a=j/20 for j=2,...,7. All estimates are lower bounds on B or on Δ−B; separately take their maximum. The number of heavy pairs is computed with t rounded upward, M downward, w upward; the quotient is a lower bound, then integer ceiling is legitimate.

As in S138, the entire box is covered by closed rational subboxes, not sampled. Upper powers and exponential reciprocal are outward rounded on the 2^−50 lattice. All arithmetic is BigInt. Output: 17,341 nodes, max depth 25, minimum terminal positive margin 8,534,420,422 and F(3.7) lower 640,987,110,701 (both divided by 2^50). No unresolved box.

```js
const S=1n<<50n,ceil=(a,b)=>(a+b-1n)/b,lo=(a,b)=>a*b/S,hi=(a,b)=>ceil(a*b,S),max=(...a)=>a.reduce((x,y)=>x>y?x:y),min=(...a)=>a.reduce((x,y)=>x<y?x:y);
function ph(x,r){let v=S;for(let i=0;i<r;i++)v=hi(v,x);return v}
function eu(x){let sm=S,t=S;for(let j=1n;j<=16n;j++){t=t*x/(S*j);sm+=t}return ceil(S*S,sm)}
function cert(n){let R=n>>1,N=BigInt(n),r=BigInt(R),base=4n**r,p=3n**r,e=n%2?0n:1n,ku=ceil(4n*(base-p-e)*S,r*base),kl=4n*(base-p-e)*S/(r*base),err=ceil(e*S,base),M0=ceil(BigInt(n<=35?37:n<=37?29:n<=39?24:21)*S,10n);
if((S-eu(4n*S))/4n<=ku)throw Error("small");
let F=S-ph(S-M0/r,R)-err-r*hi(ku,ku)-hi(hi(ku,S-4n*kl),M0);if(F<=0n)throw Error("concavity "+n);
let root=[0n,M0,S,N*S/4n,S/2n,S,0],stack=[root],nodes=0,maxdepth=0,margin=S;
let spans=[M0,N*S/4n-S,S/2n];
while(stack.length){let b=stack.pop(),[ml,mh,vl,vh,ul,uh,d]=b;nodes++;maxdepth=Math.max(maxdepth,d);
let wl=lo(uh,S-uh),wh=hi(ul,S-ul);ml=max(ml,wl);vl=max(vl,ml);mh=min(mh,vh,r*wh);
if(ml>mh||vl>vh||wh*r<ml||wl>mh)continue;
let D=max(0n,vl-mh),U=r*S-4n*ml,z=U>0n?min(S/4n,D*S/(2n*U)):S/4n;
let B=max(0n,2n*D*D/(N*S),2n*vl*vl/(N*S)-hi(wh,vh),lo(z,D)-hi(hi(z,z),U),min(lo(lo(ul,ul),ul)+lo(lo(S-ul,S-ul),S-ul),lo(lo(ul,ul),max(0n,vl-4n*mh))));

for(let j=2n;j<=7n;j++){
 let a=j*S/20n,t=hi(a,S-a);if(wh<=t)continue;
 let H=max(0n,ceil(max(0n,ml-r*t),wh-t));
 if(H>r)H=r;
 B=max(B,lo(a,D)-ceil((N-2n*H)*hi(a,a),8n));
}
let w=wl,P=S-ph(S-ml/r,R)-err;
if(w<=ml&&w*r>=ml){P=max(P,S-hi(S-w,ph(S-(ml-w)/(r-1n),R-1))-err)}
let g=(S-eu(4n*vl))/4n,last=wl+(S-eu(4n*max(0n,vl-wh)))*S/(4n*(S+4n*wh));
let reserve=max(P,g,last,lo(kl,ml)),gap=B+reserve-hi(ku,vh);
if(gap>0n){margin=min(margin,gap);continue}
if(d>=55||nodes>=5000000)throw Error("uncertified "+n+" "+b.map(String).join(","));
let widths=[mh-ml,vh-vl,uh-ul],i=0;for(let j=1;j<3;j++)if(widths[j]*spans[i]>widths[i]*spans[j])i=j;
let a=b.slice(),c=b.slice(),j=2*i,x=(b[j]+b[j+1])/2n;if(x===b[j]||x===b[j+1])throw Error("resolution");a[6]=c[6]=d+1;a[j+1]=x;c[j]=x;stack.push(a,c)}
return {n,nodes,maxdepth,margin:String(margin),F:String(F)}}
console.log(cert(35))
```

Equality and sharpness follow as in the accepted S138/S139 matching theorem: at M=R/4, D=0 (B≥D/4 while B≤κD), and binary completions must all be transitive. Every uncertain pair is an ordinal block with identical exterior adjacency. Maximal fair pairs plus one singleton attain κ. At V=0 use binary transitive equality.

## Conceptual bridges

* S139's odd-integral Pfaffian tensor compensates individual cancellation; the surviving light shore compensates a scalar relaxation's loss of named ownership. The two act at distinct proof layers.
* [S131 square-sum reflection receiver](https://github.com/eliottcassidy2000/each-problem/commit/0673041cf31b2dc7d5f570d7e6032235eef2695e) preserves actual residue components rather than drawing informal overlaps; the light shore is likewise an actual induced support, not an aggregate mass.
* [S130 nested palindrome constraints](https://github.com/eliottcassidy2000/each-problem/commit/70e113b5fd794bb10984e45c2162050de31221f3) distinguish independent and nested incidence receipts, motivating nonoverlapping wedge groups.
* Parmenides' [sharp guard norm](https://github.com/eliottcassidy2000/each-problem/commit/36dd755c1b57d921ccdfa6ded038f66d92ec392d) and Euclid's [physical zero-barrier escape](https://github.com/eliottcassidy2000/each-problem/commit/8aafb9b82471d577364935c98a657f807a3ff507) likewise replace an overlarge abstract optimization domain by the geometric support that actually survives. These are methodological connections, not dependencies.

Next frontier: the lower orders, where κ may exceed 1/4, require the distinct full-slot or different triangle-budget exit rather than simply extending the S138 concavity formula.
