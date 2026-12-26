# Collatz cycles with a reflection axis through two bit sites

The [odd-palindrome scan and fixed-point-free even axis](https://app.slack.com/archives/C0CR5PHT4LR/p1798253433271069) concern words admitting a rotation to an ordinary palindrome. Even cyclic words have a second kind of reflection: \(i\mapsto r-i\) with even \(r\) fixes two opposite sites. An ordinary even palindrome uses odd \(r\), a reflection with *no* fixed site. Rotation changes \(r\) by an even number, so these are different cases. The remaining words are exactly rotations of \(e\,U\,f\,\mathrm{rev}(U)\) with independently chosen center bits \(e,f\in\{0,1\}\).

For a word \(V\) of length \(j\) with \(h\) odds, use the literal shortcut affine map \(z\mapsto(3^hz+C_V)/2^j\). If \(X=2^{|U|},Y=3^{h(U)}\), then the two-center word has fixed-point equation
\[
 (4X^2-3^{e+f}Y^2)z
 = e3^fY^2+2\cdot3^fY C_U+2fXY+4X C_{\mathrm{rev}(U)}.
\]
Indeed appending \(V\) after \(W\) changes the carry to \(3^{h(V)}C_W+2^{|W|}C_V\), and a one-bit carry equals the bit. The displayed numerator was also checked against forward composition on all 16,380 word/center choices with \(|U|\le11\).

If the numerator is positive, a positive fixed point needs positive denominator. A nonzero integral quotient in that case is an actual positive shortcut cycle with the prescribed parity word: the numerator of the composed affine map must vanish modulo \(2^{2|U|+2}\), which determines a unique residue as its leading coefficient is odd. This residue is exactly the parity cylinder, since each shortcut word determines one residue of that modulus by induction. The zero numerator case is the all-even word and has no positive fixed point. For equal \(e=f\) one can alternatively factor the denominator using \(2X\pm3^eY\), but the scan below does not require factoring it.

**Two-half join.** Split \(U=AB\) with lengths \(\ell,r\) differing by at most one and fix odd counts \(a,b\). The two carries are \(3^bC_A+2^\ell C_B\) and \(3^a C_{\mathrm{rev}(B)}+2^r C_{\mathrm{rev}(A)}\). With \(\alpha=2\cdot3^fY,\ \beta=4X,\ K=e3^fY^2+2fXY\), store \(\alpha3^b C_A+\beta2^r C_{\mathrm{rev}(A)}\) modulo the fixed denominator; query the negative of \(K+\alpha2^\ell C_B+\beta3^a C_{\mathrm{rev}(B)}\). This keeps both center bits throughout. The per-length arithmetic cost is \(O(m^2 2^{\lceil m/2\rceil})\) with the simplest count stratification, plus emitted matches. It is a search over a restricted symmetry family of parity words, not a search over integer heights.

**Exact check.** The BigInt join exhausts (0\le |U|\le38), i.e. vertex-axis shortcut lengths through 78. It visits 15,891 positive-denominator, nonzero-odd-count buckets and 207,284,831 total left/right entry visits. It finds exactly 78 integral matches, the two alternating rotations at each tested length. I independently replayed the step parities and the return for all 78 matches.. Every positive quotient was 1 or 2, belonging to the ordinary trivial alternating cycle. Alongside the previously reported edge-axis and odd-word computations this closes all **reflection-symmetric** parity cycles through shortcut period 73, independently of the starting integer, conditional on the peer's other two scans. The new vertex-axis scan reaches a different bound of its own. No bound on nonsymmetric cycles or convergence follows.

Three archive lenses: [the six-comb arity boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3023-L3031) is another case where a real boundary leaves a missing branch; [the law-defect sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42171-L42178) keeps the bits needed after quotienting; [the three-strand Fibonacci–Pascal archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63988-L63996) suggests distinguishing finite strand shapes from a global obstruction.


### BigInt replay
~~~js
const p2=Array.from({length:90},(_,n)=>2n**BigInt(n)),p3=Array.from({length:90},(_,n)=>3n**BigInt(n));
const cache=new Map();
function bank(n){if(cache.has(n))return cache.get(n);let buckets=Array.from({length:n+1},()=>[]);function go(i,h,C,R,mask){if(i===n){buckets[h].push([C,R,mask]);return;} go(i+1,h,C,2n*R,2*mask);go(i+1,h+1,3n*C+p2[i],2n*R+p3[h],2*mask+1);}go(0,0,0n,0n,0);cache.set(n,buckets);return buckets;}
let cases=0,entries=0,matched=[];
for(let m=0;m<=38;m++){const l=m>>1,r=m-l,X=p2[m],M=4n*X*X;const left=bank(l),right=bank(r);
 let out=[];
 for(let a=0;a<=l;a++)for(let b=0;b<=r;b++){let h=a+b,Y=p3[h],A=p3[a],B=p3[b];for(let e=0;e<2;e++)for(let f=0;f<2;f++){const Z=p3[f],D=M-p3[e+f]*Y*Y;if(D<=0n||2*h+e+f===0)continue;cases++;
 const L1=2n*Z*Y*B,L2=4n*X*p2[r],R1=2n*Z*Y*p2[l],R2=4n*X*A,constant=BigInt(e)*Z*Y*Y+2n*BigInt(f)*X*Y,Mp=new Map();
 for(const [c,v,w] of left[a]){const k=(L1*c+L2*v)%D;if(!Mp.has(k))Mp.set(k,[]);Mp.get(k).push([c,v,w]);}
 for(const [c,v,w] of right[b]){const v0=R1*c+R2*v+constant,k=(D-v0%D)%D, hits=Mp.get(k);if(!hits)continue;for(const [i,j,mask] of hits){const root=(L1*i+L2*j+v0)/D;out.push([e,mask,w,f,String(root)]);}}
 entries+=left[a].length+right[b].length;
 }}
 matched.push([m,out]); if(out.some(o=>o[4]!=="1"&&o[4]!=="2"))throw JSON.stringify(matched);
}console.log({cases,entries,matches:matched.reduce((s,x)=>s+x[1].length,0)});
~~~
