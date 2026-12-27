# The second ternary unit digit identifies the last reset

This extends the [last-reset and renewal calculation](https://github.com/eliottcassidy2000/each-problem/commit/3c95a884465349c7b47664b8f3a1767037b2658a), under the same cap-two grammar. The one-unit test distinguishes clean from dirty; the second unit digit also distinguishes the two odd dirty reset types. Write A=001, D=00011, U=01, V=0011, B=011. Suppose the segment has stable entry \(27\mid Y=x+10\).

For the normalized terminal unit \(u=Y_{\rm end}/3^v\bmod9\), let \(j=\lfloor(v-3)/2\rfloor\) when \(v\ge3\) is odd. The following are exact:

| Last reset | Final valuation | Unit after undoing the common trailing power |
|---|---:|---|
| A | \(3+2j\) | \(8^j u=7\bmod9\) |
| D | \(3+2j\) | \(8^j u=2\bmod9\) |
| U | \(3+2j\), with \(j+1\) trailing B's | \(8^j u\in\{8,5\}\bmod9\) |
| V | \(2+2j\) | \(8^j u\in\{4,7\}\bmod9\) |

The exceptional valuations 0 and 1 identify the chain and U with no trailing B, respectively. No state of valuation 1 immediately before a token is anything other than \(3\bmod9\): U gives \(3\bmod9\) from any multiple of 3; other tokens cannot have valuation 1. Therefore the input of U or V is \(0\) or \(3\bmod9\), with the second case iff the preceding token is U. The A/D formulas at stable entry give \((Y/9+2)/8\equiv7\) and \((Y/3+10)/32\equiv2\bmod9\). The U/V formulas after dividing their reset powers give \((Y+4)/4\in\{1,4\}\) and \((Y+10)/16\in\{4,7\}\bmod9\), respectively. Each trailing B multiplies the normalized unit by \(8^{-1}\). When comparing U against A/D at the same valuation, it has one extra B, so its two signatures are \(-1,-4\bmod9\). Hence the two ternary unit digits determine the last reset, the exact number of trailing B's, and (for U or V) the indicator that the preceding token was U.

One unit digit is insufficient: the words D and AUB have output valuation 3 and the same unit modulo 3, but different units modulo 9. Both are actual finite parity words on infinitely many stable-entry positive integers, by CRT between the binary parity cylinder and \(Y\equiv0\bmod27\). This is not a decoder for the entire preceding segment: for example AU and ABU both have valuation 1 with unit 1 modulo 9 on stable entry, so the observer can forget an interior B. The result does not claim an inverse that crosses an arbitrary dirty segment.
