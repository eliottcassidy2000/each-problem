# S108b: corrected global minimum of degree-two Hamilton variance fraction

Source read: [actual S108b script and result](https://github.com/eliottcassidy2000/math/commit/a667680ea7a5c2bb949d96dd67de75d79ea17458). The source uses old energy 2(n-2k)^k/(n)_(2k); it first fails at n=8. Correct [even-block energy](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), also [mesoscopic analysis](https://github.com/eliottcassidy2000/each-problem/commit/0347b09e510f22430e674ce1918005d0e3a16df5), is
E_(2k) = sum_{c=1}^k 2^c binom(n-2k,c)binom(k-1,c-1)/(n)_(2k).
The exact minimum of E2/sum E_(2k) for n>=3 is **120/131**, attained at both n=7 and n=8 only. The previously reported n=8 minimum 54/59 is false.

Proof: for 3<=n<=63 evaluate the integer common-denominator numerators using code below. At n>=64, the uniform level bound E_(2k)<=4^k/(k! n^k) from the [log-H analysis](https://github.com/eliottcassidy2000/each-problem/commit/58eb56a) gives
R=(sum_{k>=2} E_(2k))/E2 <= 4(n-1)/(n(n-2)(1-4/(3n))) < 11/120
(the ratio between successive majorant terms is at most 4/(3n) for k>=2). For n>=64 bound this by 4*63/[64*62*(1-4/192)] < 11/120, since each factor decreases. Thus the finite check plus the analytic tail covers all n. No claim of full monotonicity. The log-H variance asymptotic from the same prior proof is 2/n+6/n²+O(n^-3) (or o(n^-2) suffices), while the additive relative variance is 2/n+O(n^-3). Their ratio to the lognormal comparison tends to one, not a nonzero persistent width.

Exact replay (JS, BigInt):
```
function B(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=0;i<k;i++)x=x*BigInt(n-i)/BigInt(i+1);return x}
for(let n=3;n<=63;n++){
 let den=0n,num=0n;
 for(let k=1;2*k<n;k++){
  let s=0n;for(let c=1;c<=k;c++)s+=2n**BigInt(c)*B(n-2*k,c)*B(k-1,c-1);
  let f=1n;for(let i=2;i<=n-2*k;i++)f*=BigInt(i);
  den+=s*f;if(k===1)num=s*f;
 }
 if(131n*num<120n*den || ((131n*num===120n*den)!==(n===7||n===8)))throw Error(n);
}
```
All 61 checks passed. This fixes the source's claimed demographic transition location using exact counts and a global bound; does not prove the Chan–Pak spectrum.
