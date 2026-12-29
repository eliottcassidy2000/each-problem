# Two gates suffice: every admissible mixed-modulus Hamilton residue

Chronological transfer 560/5415, index 5207 S179. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S179.md), especially the [odd-modulus synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/spectrum/REPORT.md). We extend it to all mixed moduli and remove the claimed need for the third gate 001 when 3 divides the odd modulus.

## The theorem

For every M=2^k m, m odd, k≥0, and any residue r modulo M (required odd if k≥1), a strongly connected one-apex tournament has H≡r modulo M. The word starts 1, ends 0, and in between uses only blocks 1 and 01. For m>1, let d=ord_m(2). Its order is at most

    k+3+max(0,(k−1)(k+2)/2)+2(m−1)(k+d+1).

For m=1 omit the last term. For odd M, a simpler word needs at most (m−1)(d+1)+3 vertices, since the initial x=2 already matches the steering target. No bound on the exact lift near the target is claimed.

## Exact construction

Let T(w) be the tournament on a transitive chain and an apex, with apex→i when bit i is 1. The archive proves the append recurrence (s,p,h)→(2s+b,b,h+(1−b)(s+p)), where s is the binary value, p the last bit, h=H. After initial 1 put x=s+1, obtaining (x,h)=(2,1). Before the final zero, p=1. The gates

    B: append 1,      (x,h)→(2x,h)
    A: append 01,     (x,h)→(4x−2,h+x)

are actual integer transitions. The final zero adds x to h.

First correct the dyadic residue. At the end of each A gate x≡2 (mod 4); this holds initially as well. For j=1,...,k−1, inspect bit j of h. If it differs from the desired bit of r, apply B^(j−1) followed by A. This increases h by a number with exact 2-adic valuation j, flipping that bit and preserving every lower bit. It restores x≡2 (mod 4). If the bit already agrees, do nothing. Odd parity of h is automatic. Thus h≡r mod 2^k after at most sum_{j=1}^{k−1}(j+1) extra bits (zero for k=0,1).

Next work modulo m without changing any of those corrected dyadic bits. For m>1 choose e_2,e_1≥k with e_i≡−i mod d and e_i≤k+d−1. Positivity of the word is literal; no inverse append is used. Apply B^e2 then A. Modulo m this moves x→x−2 and adds x/4 to h. Over the integers the added quantity 2^e2 x is divisible by 2^k. Repeat at most m−1 times to achieve x≡2 mod m (2 is a unit and subtraction by 2 cycles through all m residues).

Now B^e1 followed by A acts modulo m by (x,h)→(2x−2,h+x/2). At x=2 it FIXES x and adds exactly 1 to h, for every odd m, including powers of 3. It too preserves the entire dyadic h register. Repeat at most m−1 times until h≡r−2^(k+1) mod m. Finally append k ones then a zero. The new zero contributes 2^k x, zero modulo 2^k and 2^(k+1) modulo m, delivering H≡r modulo both. For m=1 just skip the odd steering and translation. The word begins 1 and ends 0, making apex→first→...→last→apex a directed Hamilton cycle. Thus the construction is strong. The stated length follows by summing gate costs. In the pure odd case the translation at x=2 is used directly, with no dyadic phase or x steering; only r−3 mod m repetitions are needed.

The old proof invoked the commutator increment 3/4 and an additional 001 gate to make a unit. The fixed-x return AB^(−1) instead has increment 1 at x=2, so the third gate is not essential. The exponent e_1 implements it positively even in the mixed-modulus case.

## Finite reproducible controls

The following JavaScript implements the above exact word construction and replays the independent s,p,h append recurrence. It checked all 32,768 admissible targets for 0≤k≤7 and odd 1≤m≤31. Maximum word length 1620. For k=5,m=9,r=7 an actual H is 3841152361065056040938599215454924615 (≡7 mod 288); this shows why the exact-lift issue still matters.

```js
function synth(k,m,r){
const M=BigInt(m)*(1n<<BigInt(k)),dy=1n<<BigInt(k), mod=(x,q)=>((x%q)+q)%q; let w="1",x=2n,h=1n;function B(j){w+="1".repeat(j);x=mod(x*(1n<<BigInt(j)),M)}function A(){w+="01";h=mod(h+x,M);x=mod(4n*x-2n,M)}
// dyadic low bits; x tracked mod M, positive v2 when precision >=2
for(let j=1;j<k;j++)if(((h^BigInt(r))>>BigInt(j))&1n){B(j-1);A()}
if(m>1){let ord=1, v=2%m;while(v!==1){v=v*2%m;ord++} const ex=a=>k+(((-a-k)%ord+ord)%ord); let e2=ex(2),e1=ex(1);for(let j=0;mod(x,BigInt(m))!==2n%BigInt(m);j++){if(j>=m)throw "x";B(e2);A();}let target=mod(BigInt(r)-(1n<<BigInt(k))*2n,BigInt(m));for(let j=0;mod(h,BigInt(m))!==target;j++){if(j>=m)throw "h";B(e1);A()}}
B(k);w+="0";h=mod(h+x,M);
let s=0n,p=0n,H=1n;for(const b of w){const a=BigInt(b);if(!a)H+=s+p;s=2n*s+a;p=a;}if(mod(H,M)!==mod(BigInt(r),M)||h!==mod(H,M))throw "failure";return {w,H};
}
let tests=0;
for(let k=0;k<=7;k++)for(let m=1;m<=31;m+=2){
  const q=m*2**k;
  for(let r=k?1:0;r<q;r+=k?2:1){synth(k,m,r);tests++;}
}
if(tests!==32768)throw Error("census");
```

## Broader implications and scope

Every compatible finite mixed-modulus bank of admissible Hamilton residues is now realized by a *single strong one-apex tournament*. A proof of a forbidden positive odd Hamilton count cannot be a simple assertion that its class is absent from any finite congruence bank, even one including powers of 2. This does not rule out congruences combined with order bounds or exact inequalities. The all-height one-apex mixed-fork obstruction of [Shannon](https://github.com/eliottcassidy2000/each-problem/commit/ae714f0e1b873b19e67bb7a72b01eddfb4abbb94) concerns the exact pair 2H±1 at the same seam; this theorem fills arbitrary residue targets, not exact children. It offers no renewable complete tree and no Chan–Pak proof.

Three niche archive lenses: [periodic rational Collatz centers and mismatch precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/collatz/RESULT.md), [sharp slope language and finite-shadow limit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md), [nested reverse-arc coupling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-apex-recursion-modular-tree-recursive-H-and-recursive-carving-s531.md). The separate dyadic and odd controls are a finite marked modular compiler, not an exact Collatz descent certificate.
