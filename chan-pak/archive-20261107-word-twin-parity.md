# Final-letter twins give a parity audit of a word census

[Reviewed kind-pasteur S14, THM-4904 and MISTAKE-733](https://github.com/eliottcassidy2000/math/commit/a6c471c45a4395bc985dbd603a9b278cef5adb02) proves the final-letter decomposition `M_K(N)=[N=1]+2A_(K−1)(N)+B_K(N)` in its specified reduced-word convention. It counts words with bounded root changes, not graph classes, profiles, or a universal coverage cutoff.

For N>1, odd multiplicity occurs exactly when the unpaired part (B_K(N)) is odd. Thus a positive chamber with (B_K=0) has even multiplicity and cannot yield a singleton, regardless of how many actual paired witnesses it contains. Conversely at a singleton one has (A_{K-1}=0) and (B_K=1); this is stronger than merely seeing one reduced word. For a bounded target range, compute the parity histogram by the unpaired summand alone, but retain both summands when answering total multiplicity. The archive's different finite singleton lists for words, profiles and strong classes cannot be substituted for each other.

**Next test:** use identical range and reduction conventions when comparing the odd-multiplicity histogram with the prior chamber census.
