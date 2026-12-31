# Common-factor lift witness classifier at every height

[Source S52 / THM-621](https://github.com/eliottcassidy2000/math/commit/d09d46dbfd13e2de3b7de00f1dbd08f888b7a3cd) already corrects the S51 set label and gives the six 14-fold rows. The previous [high-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/d11bd8085fd3e749b5b3026819871f941cff8001) proves its parked prime all-height generalization. Here we extend the self-referential witness to arbitrary common-factor MULTIPLE lifts.

## Theorem
Let m>=3, L>=2 be integers, let R subset of {r: m/2<r<=m}, and form W=([1,m] minus R) union {Lr:r in R}. Write D=Lm+1 and t=L/D. Then t is a clearance >=t witness iff
1. m belongs to R;
2. for every other r in R, the least nonnegative residue Lr mod m is at least 2.

At this time the clearance is exactly t (runner 1 and Lm bind). This is a theorem about a particular named physical witness, not an upper bound for the global maximum of every multiple-lift bank.

Proof: If m remains, its distance at t is 1/D<t. Every other unlifted runner v<=m-1 has vt in [t,1-t] since 1-(m-1)t=(L+1)/D>t. For lifted m, Lm*t=L-t. For any other lifted r, write Lr=mq+s, 0<=s<m. Because m/2<r<m and L>=2, 1<=q<=L-1. Since L²r=qD+Ls-q, the signed numerator of the lifted phase is Ls-q. If s=0 or1 its distance is less than L. If 2<=s<=m-1 it lies in [L+1,D-L-2], so it is strictly safe. This proves all directions including the exact equality boundary.

## All-subset classification

All high-hole subsets containing m preserve this one witness iff gcd(L,m)=2 OR gcd(L,m)=1 and the least positive inverse of L modulo m is <=m/2. (The gcd=2 class is empty at odd m.) Indeed if g=gcd(L,m)>=3 then r=m-m/g is a forbidden high residue with s=0. For g=2, the only nonzero zero-residue r=m/2 is excluded and s=1 never occurs. For g=1 the unique inverse r of L is the only possible forbidden residue. Thus the number of robust multiplier residue classes is phi(m)/2 plus phi(m/2) when m is even, phi(m)/2 otherwise.

More finely let K=ceil(m/2)-1 count possible extra lifted sites; if g>1, f=ceil(g/2)-1 are forbidden; if g=1, f=indicator(inverse>m/2). Exactly 2^(K-f) top-containing high-hole subsets preserve the witness, no census of subsets required. At m=12 the robust L residue classes are 1,2,5,10 mod12. The actual S52 factor L=14 belongs to the gcd-two class, giving 32 subsets and the same t=14/169 for all. In fact for EVERY odd n>=5, not necessarily prime, m=n-1 and L=n+1=m+2 give the same robust witness (n+1)/n² for every high-hole set containing its top index. This establishes the archived margin uniformly on that multi-lift branch. It does not show all multiple lifts are common-factor or contain the top, nor that the maximum equals this witness: e.g. at m=12,R={11,12},L=14 the actual maximum is larger.

For distinct replacement factors or a general added speed v, the literal fixed-witness decoder is also exact: write v=mq+s, then safe iff the residue Ls-q mod D lies in [L,D-L]. This preserves the floor quotient and not merely the residue mod m; common-factor high sites make that quotient automatically small. The exact quotient is the additional mark which can be paired with a physical interval compiler such as [Erdős's fixed-shape integer compiler](https://github.com/eliottcassidy2000/each-problem/commit/bafce9e8549352fec1acade41fd753f97ec5c6e7). It is a local reduction, not a new global height cap.

## Replay
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let cases=0,cls=0,non=0;
for(let m=4;m<=120;m+=2)for(let L=2;L<=3*m;L++){
 let D=L*m+1,all=true;for(let r=m/2+1;r<m;r++){
 let x=(L*L*r)%D,actual=Math.min(x,D-x)>=L,pred=(L*r%m)>=2;
 if(actual!==pred)throw Error([m,L,r,x,pred]);cases++;all&&=actual}
 let g=gcd(L,m),inv=0;if(g===1){for(let a=1;a<m;a++)if(a*L%m===1){inv=a;break}}
 let good=g===2||(g===1&&inv<=m/2);
 if(all!==good)throw Error([m,L,g,inv]);cls++;if(good)non++;
}
console.log({cases,cls,good:non})
```
430110 integer residue comparisons and 10915 all-subset classifiers, on even m<=120 and L<=3m; 5455 robust pairs. Direct proof covers odd m too.

Three archive lenses: [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) emphasizes that one physical witness need not cover every type; [path/cycle recurrence seam](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) motivates retaining the actual wrap q; [simple-cycle versus closed-walk parity](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) warns against dropping quotient information. Euler's [top-band survival curve](https://github.com/eliottcassidy2000/each-problem/commit/15e9cbf220f56370f80bd4566328ca2e8450448b) complements this fixed witness with the exact one-tail window mass; this note treats simultaneous common-factor lifted sites.
