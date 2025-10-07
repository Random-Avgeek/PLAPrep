import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RefreshCw, Zap, Lightbulb } from 'lucide-react';

// --- Algorithm Explanation ---

const ManacherExplanation = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200 mb-6 prose prose-slate max-w-none">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
            <Lightbulb className="inline-block w-7 h-7 mr-3 text-yellow-500" />
            Understanding Manacher's Algorithm
        </h2>
        
        <p>
            The goal of Manacher's algorithm is to find the longest palindromic substring in <strong>linear time (O(n))</strong>. A naive approach is slow (O(n³)), and even the common "expand from center" method is O(n²). Manacher's is faster because it cleverly reuses information.
        </p>

        <h3 className="font-semibold text-slate-800 mt-4">Core Idea 1: Unifying Palindromes</h3>
        <p>
            The first challenge is that palindromes can have odd ("aba") or even ("abba") lengths, which usually require separate logic. The algorithm solves this by transforming the string:
        </p>
        <ul>
            <li><strong>Input:</strong> <code>"banana"</code></li>
            <li><strong>Transformed (T):</strong> <code>^#b#a#n#a#n#a#$</code></li>
        </ul>
        <p>By inserting '#' between each character, every potential palindrome (even or odd) now has a single, unique center in the transformed string `T`. The `^` and `$` are sentinels to avoid out-of-bounds checks.</p>

        <h3 className="font-semibold text-slate-800 mt-4">Core Idea 2: Dynamic Programming with Symmetry</h3>
        <p>
            The algorithm maintains a "window" of the palindrome that has reached the farthest to the right.
        </p>
        <ul>
            <li><strong>C (Center):</strong> The center of this rightmost-reaching palindrome.</li>
            <li><strong>R (Right Boundary):</strong> The right edge of this palindrome (`R = C + P[C]`).</li>
            <li><strong>P Array:</strong> The heart of the algorithm. `P[i]` stores the radius of the palindrome centered at `T[i]`.</li>
        </ul>
        <p>
            When processing a new position `i` that is <em>within</em> this window {'(`i < R`)'}, we can use symmetry. We find `i`'s "mirror" position across `C`. The palindrome at `i` will be at least as long as its mirrored counterpart. This allows the algorithm to initialize the palindrome radius with a smart guess instead of starting from zero, which is the source of its O(n) efficiency.
        </p>
    </div>
);


// --- React Component ---

const ManacherVisualize = () => {
    const [inputString, setInputString] = useState('banana');
    const [transformedString, setTransformedString] = useState('');
    const [pArray, setPArray] = useState<number[]>([]);
    const [C, setC] = useState(0);
    const [R, setR] = useState(0);
    const [i, setI] = useState(0);
    const [mirror, setMirror] = useState(0);
    const [highlights, setHighlights] = useState({ compare: [] as number[], expansion: '' });
    const [logs, setLogs] = useState<string[]>([]);
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [speed, setSpeed] = useState(1200);
    const [result, setResult] = useState('');

    const logContainerRef = useRef<HTMLDivElement>(null);
    const pauseRef = useRef(isPaused);

    useEffect(() => {
        pauseRef.current = isPaused;
    }, [isPaused]);

    const sleep = (ms: number) => new Promise(resolve => {
        const check = () => {
            if (!pauseRef.current) {
                setTimeout(resolve, ms);
            } else {
                setTimeout(check, 100);
            }
        };
        check();
    });

    const addLog = (message: string) => {
        setLogs(prev => [...prev, message]);
    };

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    const resetState = () => {
        setInputString('banana');
        setTransformedString('');
        setPArray([]);
        setC(0);
        setR(0);
        setI(0);
        setMirror(0);
        setHighlights({ compare: [], expansion: '' });
        setLogs([]);
        setIsRunning(false);
        setIsPaused(false);
        setResult('');
    };

    const visualizeManacher = async (s: string) => {
        setIsRunning(true);
        setIsPaused(false);
        setResult('');
        setLogs([]);

        addLog('<strong>START: Visualizing Manacher\'s Algorithm</strong>');
        addLog(`Original String: "${s}"`);
        
        const T = `^#${s.split('').join('#')}#$`;
        addLog(`Preprocessing string...`);
        setTransformedString(T);
        await sleep(speed);
        addLog(`Transformed String (T): "${T}"`);

        const n = T.length;
        const P = new Array(n).fill(0);
        setPArray([...P]);

        let currentC = 0, currentR = 0;
        setC(currentC);
        setR(currentR);
        await sleep(speed * 2);

        for (let currentI = 1; currentI < n - 1; currentI++) {
            setI(currentI);
            addLog(`<strong>--- Iteration i = ${currentI} ---</strong> (Character: '${T[currentI]}')`);
            await sleep(speed);

            const currentMirror = 2 * currentC - currentI;
            setMirror(currentMirror);
            addLog(`Calculating mirror of ${currentI} across C=${currentC}: <strong>mirror = ${currentMirror}</strong>`);
            await sleep(speed);

            if (currentI < currentR) {
                P[currentI] = Math.min(currentR - currentI, P[currentMirror]);
                addLog(`Optimization: i < R (${currentI} < ${currentR}). Init P[${currentI}] = min(${currentR - currentI}, ${P[currentMirror]}) = <strong>${P[currentI]}</strong>.`);
                setPArray([...P]);
            } else {
                addLog(`No optimization: i >= R (${currentI} >= ${currentR}). Init P[${currentI}] = 0.`);
            }
            await sleep(speed);
            
            addLog(`Attempting to expand palindrome centered at ${currentI} from radius ${P[currentI]}...`);
            await sleep(speed);

            while (T[currentI + 1 + P[currentI]] === T[currentI - 1 - P[currentI]]) {
                const leftIdx = currentI - 1 - P[currentI];
                const rightIdx = currentI + 1 + P[currentI];
                setHighlights({ compare: [leftIdx, rightIdx], expansion: 'match' });
                
                addLog(`Comparing T[${leftIdx}] ('${T[leftIdx]}') and T[${rightIdx}] ('${T[rightIdx]}')... <strong>Match!</strong>`);
                
                P[currentI]++;
                setPArray([...P]);
                await sleep(speed);
            }
            
            const leftIdx = currentI - 1 - P[currentI];
            const rightIdx = currentI + 1 + P[currentI];
            setHighlights({ compare: [leftIdx, rightIdx], expansion: 'mismatch' });
            addLog(`Comparing T[${leftIdx}] ('${T[leftIdx]}') and T[${rightIdx}] ('${T[rightIdx]}')... Mismatch. Expansion stopped.`);
            await sleep(speed * 1.5);

            if (currentI + P[currentI] > currentR) {
                currentC = currentI;
                currentR = currentI + P[currentI];
                addLog(`New rightmost palindrome! Updating C = <strong>${currentC}</strong>, R = <strong>${currentR}</strong>.`);
                setC(currentC);
                setR(currentR);
            } else {
                addLog(`Palindrome did not extend past R. C and R remain unchanged.`);
            }
            await sleep(speed * 2);
        }
        
        setHighlights({ compare: [], expansion: '' });
        addLog(`<strong>Main loop finished. Finding longest palindrome from P array.</strong>`);
        await sleep(speed);

        let maxLen = 0, centerIndex = 0;
        for (let j = 1; j < n - 1; j++) {
            if (P[j] > maxLen) {
                maxLen = P[j];
                centerIndex = j;
            }
        }
        
        addLog(`Max radius found: <strong>${maxLen}</strong> at center index <strong>${centerIndex}</strong>.`);
        await sleep(speed * 2);

        const start = (centerIndex - maxLen) / 2;
        const longestPalindrome = s.substring(start, start + maxLen);

        setResult(longestPalindrome);
        addLog(`<strong>Algorithm finished. Longest palindrome: "${longestPalindrome}"</strong>`);

        setIsRunning(false);
    };

    return (
        <div className="space-y-6">
            <ManacherExplanation />

            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Interactive Visualizer</h3>
                <div className="flex flex-col sm:flex-row gap-4 items-center pt-4 border-t border-slate-200">
                    <input type="text" value={inputString} onChange={(e) => setInputString(e.target.value)} disabled={isRunning} className="w-full sm:w-1/2 bg-slate-100 text-slate-800 rounded-md px-4 py-2 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    <div className="flex gap-2">
                        <button onClick={() => visualizeManacher(inputString)} disabled={isRunning} className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-400">
                            <Play className="w-5 h-5 mr-2" /> Start
                        </button>
                         <button onClick={() => setIsPaused(!isPaused)} disabled={!isRunning} className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-400">
                            {isPaused ? <Play className="w-5 h-5"/> : <Pause className="w-5 h-5" />}
                        </button>
                        <button onClick={resetState} className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                            <RefreshCw className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                 <div className="mt-4 flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-slate-500" />
                    <label htmlFor="speed-slider" className="text-sm font-medium text-slate-600">Speed:</label>
                    <input type="range" id="speed-slider" min="50" max="2000" value={2050 - speed} onChange={(e) => setSpeed(2050 - parseInt(e.target.value))} className="w-48"/>
                </div>
            </div>

            <div className="overflow-x-auto p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="flex flex-nowrap justify-center">
                    {transformedString.split('').map((char, index) => (
                        <div key={index} className={`w-10 h-10 flex items-center justify-center font-mono text-lg font-bold border transition-all duration-300
                            ${i === index ? 'bg-yellow-300 text-black' : 'bg-slate-200 text-slate-700'}
                            ${mirror === index ? 'ring-2 ring-purple-500' : ''}
                            ${C === index ? 'border-2 border-blue-600' : 'border-slate-300'}
                            ${R === index ? 'border-r-4 border-indigo-600' : ''}
                            ${highlights.compare.includes(index) ? (highlights.expansion === 'match' ? 'bg-green-400' : 'bg-red-400') : ''}
                        `}>
                            {char}
                        </div>
                    ))}
                </div>
                <div className="flex flex-nowrap justify-center mt-2">
                     {pArray.map((val, index) => (
                        <div key={index} className={`w-10 h-10 flex items-center justify-center font-mono text-lg border transition-all duration-300
                             ${i === index ? 'bg-yellow-300 text-black' : 'bg-slate-100 text-slate-600'}
                             ${C === index ? 'border-2 border-blue-600' : 'border-slate-300'}
                        `}>
                            {val}
                        </div>
                    ))}
                </div>
                 <div className="mt-2 text-center text-xs text-slate-500">
                    <p>Top row: Transformed String (T) | Bottom row: P Array (Radius)</p>
                 </div>
            </div>
            
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-sm text-slate-500">Center (C)</p>
                    <p className="text-2xl font-bold font-mono text-blue-600">{C}</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-sm text-slate-500">Right Boundary (R)</p>
                    <p className="text-2xl font-bold font-mono text-indigo-600">{R}</p>
                </div>
                 <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <p className="text-sm text-slate-500">Current Index (i)</p>
                    <p className="text-2xl font-bold font-mono text-yellow-500">{i}</p>
                </div>
            </div>

            <div ref={logContainerRef} className="bg-slate-900 text-white rounded-xl p-6 border border-slate-700 h-80 overflow-y-auto font-mono text-sm space-y-3">
                {logs.length === 0 && <p className="text-slate-500">Log will appear here...</p>}
                {logs.map((logMsg, index) => <div key={index} dangerouslySetInnerHTML={{ __html: logMsg }} />)}
            </div>

            {result && (
                 <div className="text-center bg-green-100 p-4 rounded-xl border border-green-300">
                     <p className="text-lg font-semibold text-green-800">Longest Palindromic Substring Found:</p>
                     <p className="text-3xl font-bold text-green-700 font-mono tracking-wider">{result}</p>
                </div>
            )}
        </div>
    );
}

export default ManacherVisualize;
