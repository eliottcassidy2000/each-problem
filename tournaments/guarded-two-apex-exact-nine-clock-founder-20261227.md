# Exact nine-clock founder eliminates every mixed low-conductor character

In the guarded two-apex cut chart H=2m+1-2z(m), z uses pair weight 1 at separation 1 and 2^(d-2) at separation d>=2. The normalized address is F=m-z. For a simultaneous modulus M=2^k W, W odd, the forward/reverse mixing argument has an exceptional odd conductor 3 or 9 because reverse is signed forward mod3. The low-conductor damping bank can be replaced by one exact O(k)-length founder.

Take the following length-nine binary words, written as integers by increasing bit position:
494,458,296,251,242,161,431,395,386.
For each, its forward integer is 8 mod9 and its nine-bit reversal is 5 mod9. Define the temporary pure weight z_p=sum_{i<j} b_i b_j 2^(j-i-2) mod9 using 2^-1=5 even for separation one. On these nine words z_p is exactly 0,1,...,8 in the displayed order. These facts are literal finite checks; the rows can be verified by the code below.

Stretch bit positions by g, where g>=k+2, g>=2, and g=1 mod6 (take the first such integer). This makes actual z weights all of the form 2^(g(j-i)-2), hence z mod9 equals z_p, while forward and reverse residues are unchanged because 2^g=2 mod9. Every internal z weight is divisible by 2^k. Place this block at positions >=k and separate from other blocks by at least k+1 zeroes. Then its own numerical value and all crossing z terms are also constant modulo 2^k (in fact vanish for the terms involving this block). All crossing z terms mod9 depend only on forward/reverse residues of the founder, so are constant under selection of its word. Thus conditional on EVERY other bit of the complete cut, uniformly selecting one of the nine founder words makes F mod9 uniform while leaving F mod2^k fixed. It annihilates every character with odd component conductor 3 or 9, including mixed dyadic characters, EXACTLY. No repetition, no approximate damping, no added nontransitive vertices. Founder length 8g+1=O(k+1).

## Fewer high-character block pairs
Retain the guarded X/Y Fourier argument, choosing m=2k+8 block pairs. The full odd chart is uniform up to 1.03 conditional atom factor on its mod3-compatible fibers. For effective conductor e=d/gcd(d,9)>1, the mixed-character estimate is 1.03^m e^(-m/2), because the dyadic part is block-local and is absorbed into one-side phase functions. For each e>1, all odd conductors d over e have total phi(d)<=9 phi(e): if e is coprime to 3 the possibilities e,3e,9e sum to (1+2+6)phi(e), otherwise only 9e occurs. Including at most 2^k dyadic characters, the total is bounded by
9*1.03^8*(2*1.03^2/3)^k * sum_(e>=3 odd) e^-3.
Use sum_(e>=3 odd)e^-3 <= 1/27 + integral_1^infty (2t+1)^-3 dt =1/27+1/36. The resulting bound is <0.74, decreasing in k. Thus with the separate pure-dyadic final-block deviation <=1/8 from the previously established distance-pair argument, total <.865; all residues of F follow from the same Fourier triangle inequality. The arbitrary-modulus asymptotic order remains O((log M)^3), but the low-conductor bank is O(k) rather than O(k²), and eight base pairs replace twelve. For odd M take k=0, with no dyadic error, giving O((log M)^2) uniformly even when 3|M.

For M coprime6 one can use five X/Y pairs: sum_(e>=5,gcd(e,6)=1)e^(-3/2) <=2*5^(-3/2)+(2/3)/sqrt5<.478, so 1.03^5 times this is <.56. These are modular fixed-order compilers, not integer Chan-Pak coverage.

Exact finite founder replay:
```js
const rows=[494,458,296,251,242,161,431,395,386];
for(let s=0;s<rows.length;s++){
 let w=rows[s],r=0,z=0;
 for(let i=0;i<9;i++)if((w>>i)&1){
  r=(r+2**(8-i))%9;
  for(let j=i+1;j<9;j++)if((w>>j)&1)z=(z+(j-i===1?5:2**(j-i-2)))%9;
 }
 if(w%9!==8||r!==5||z!==s)throw Error("founder");
}
```

Archive connections: [Hamilton modular ranks](https://github.com/eliottcassidy2000/math/commit/e22b9eb57cc4504e0839c555f679c1b928f6afbe) motivates fixed-order modular spectra; [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) supplies the period-six power clock; [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) keeps the named physical switch. The this-block cancellation is exact and survives the other branches of the proof because it holds conditional on every other bit.
