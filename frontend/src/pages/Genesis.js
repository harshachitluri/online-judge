import React, { useEffect, useState } from "react";
import { LuArrowRight, LuBraces, LuChartNoAxesCombined, LuCodeXml, LuCopy, LuPlay, LuCheck, LuTerminal, LuLayers } from "react-icons/lu";
import { MODULE } from "../config/brand";
import { Button, Avatar, Segmented } from "../components/ui";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import SignalField from "../components/shell/SignalField";
import Logo from "../components/shell/Logo";
import { fetchLeaderboard } from "../services/account";
import { number as fmtNumber } from "../lib/format";

const snippets = {
    Python: [
        "def two_sum(nums, target):",
        "    seen = {}",
        "    for i, n in enumerate(nums):",
        "        diff = target - n",
        "        if diff in seen:",
        "            return [seen[diff], i]",
        "        seen[n] = i",
        "    return []"
    ],
    "C++": [
        "vector<int> twoSum(vector<int>& a, int t) {",
        "    unordered_map<int, int> seen;",
        "    for (int i = 0; i < a.size(); ++i) {",
        "        int d = t - a[i];",
        "        if (seen.count(d)) return {seen[d], i};",
        "        seen[a[i]] = i;",
        "    }",
        "    return {};",
        "}"
    ],
    Java: [
        "int[] twoSum(int[] a, int t) {",
        "    var seen = new HashMap<Integer, Integer>();",
        "    for (int i = 0; i < a.length; i++) {",
        "        int d = t - a[i];",
        "        if (seen.containsKey(d))",
        "            return new int[]{seen.get(d), i};",
        "        seen.put(a[i], i);",
        "    }",
        "    return new int[0];",
        "}"
    ]
};

const examples = [
    { nums: [2, 7, 11, 15], target: 9 },
    { nums: [3, 2, 4], target: 6 },
    { nums: [3, 3], target: 6 }
];

// Run the same algorithm as the displayed snippets, entirely in the browser.
function twoSum({ nums, target }) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        const diff = target - n;
        if (seen.has(diff)) return [seen.get(diff), i];
        seen.set(n, i);
    }
    return [];
}

const Example = () => {
    const [language, setLanguage] = useState("Python");
    const [index, setIndex] = useState(0);
    const [output, setOutput] = useState(null);
    const sample = examples[index];
    const toast = useToast();
    const copyExample = async () => {
        try {
            await navigator.clipboard.writeText(snippets[language].join("\n"));
            toast.success("Copied", "The example is on your clipboard.");
        } catch {
            toast.error("Copy unavailable", "Select the code to copy it manually.");
        }
    };

    return (
        <figure className="example-editor" id="workspace" tabIndex={-1}>
            <figcaption>
                <span className="example-label"><LuCodeXml size={17} /> Workspace preview</span>
                <Segmented items={Object.keys(snippets)} value={language} onChange={setLanguage} />
                <Button size="sm" variant="ghost" iconOnly icon={LuCopy}
                    onClick={copyExample} aria-label="Copy example code" title="Copy example code" />
                <Button size="sm" icon={LuPlay} onClick={() => setOutput(twoSum(sample))}
                    title="Run this example locally in your browser">
                    Run sample
                </Button>
            </figcaption>
            <div className="preview-body">
                <div className="preview-problem">
                    <div className="row">
                        <h2>Two Sum</h2>
                        <span className="preview-level">Easy</span>
                    </div>
                    <p>Given an array of integers and a target, return the indices of two numbers that add up to the target.</p>
                    <p>Use each element at most once.</p>
                    <div className="preview-case">
                        <label htmlFor="sample-input">Sample input</label>
                        <select id="sample-input" value={index} onChange={event => {
                            setIndex(Number(event.target.value));
                            setOutput(null);
                        }}>
                            {examples.map(({ nums, target }, i) => (
                                <option key={i} value={i}>[{nums.join(", ")}] · target {target}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <pre tabIndex={0} aria-label="Example solution"><code>
                    {snippets[language].map((line, index) => (
                        <span className="source-line" key={index}>
                            {line.split(/\b(def|int|var|return|for|if|in|new|two_sum|twoSum|enumerate|seen)\b/).map((part, i) =>
                                i % 2 ? <b key={i} className={/^(two|enumerate|seen)/.test(part) ? "symbol" : ""}>{part}</b> : part
                            )}
                            {"\n"}
                        </span>
                    ))}
                </code></pre>
            </div>
            <div className="example-io" role="status">
                <LuTerminal size={16} aria-hidden="true" />
                {output ? (
                    <span className="preview-result"><LuCheck size={16} /> Output <code>[{output.join(", ")}]</code></span>
                ) : <span>Run a sample to see the output.</span>}
                <span className="preview-runtime">Local example</span>
            </div>
        </figure>
    );
};

const features = [
    [LuLayers, "Problem sets", "Filter by difficulty, topic or company. Pick up where you left off with your saved drafts."],
    [LuBraces, "Code editor", "Write C++, Java or Python in Monaco. Resize the workspace and test your own inputs."],
    [LuChartNoAxesCombined, "Progress tracking", "Revisit submissions, compare runtimes and see which topics need more practice."]
];

const TRAJECTORY = [
    {
        phase: "Shipped",
        status: "done",
        items: [
            "Sandboxed multi-language judge (C++, Java, Python)",
            "Code editor workspace with resizable panels",
            "Topics and Companies problem tracks",
            "Analytics dashboard with derived streaks",
            "AI complexity analysis and code review"
        ]
    },
    {
        phase: "In flight",
        status: "active",
        items: [
            "Contests — live rated rounds",
            "Discussions — shared editorials and threads",
            "Notifications — a real notification pipeline"
        ]
    },
    {
        phase: "Next",
        status: "planned",
        items: [
            "Head-to-head duels with live opponent state",
            "Team rooms and private problem sets",
            "Submission replays and diff-based debugging"
        ]
    }
];


const Genesis = () => {
    const { isAuthenticated } = useAuth();
    const [leaders, setLeaders] = useState([]);
    useEffect(() => {
        fetchLeaderboard(5).then(setLeaders).catch(() => setLeaders([]));
    }, []);

    return (
        <div className="landing shell">
            <section className="intro">
                <div className="intro-copy">
                    <SignalField />
                    <h1>Solve problems.<br /><span>Write better code.</span></h1>
                    <p>Practice algorithms in C++, Java or Python. Test your approach and review every submission in one workspace.</p>
                    <div className="row row-wrap">
                        <Button variant="primary" size="lg" to={isAuthenticated ? MODULE.deck.path : "/join"} trailingIcon={LuArrowRight}>
                            {isAuthenticated ? "Open dashboard" : "Start practicing"}
                        </Button>
                        <Button variant="outline" size="lg" href="#workspace" icon={LuPlay}>Try a sample</Button>
                    </div>
                </div>
                <div className="preview-frame">
                    <Example />
                </div>
            </section>
            <section className="feature-list" id="capabilities" aria-label="Features">
                {features.map(([Icon, title, body]) => (
                    <div key={title}>
                        <Icon size={21} aria-hidden="true" />
                        <h2>{title}</h2>
                        <p>{body}</p>
                    </div>
                ))}
            </section>
            <section className="landing-section" id="proof">
                <h2>How judging works</h2>
                <div className="stack stack-5">
                    <p>Run code against a sample or your own input. Submit to test it against hidden cases. Each verdict stays in your submission history.</p>
                    <p>Complexity estimates and code review run in your browser. When you use AI chat, Gemini receives your message and the code you share.</p>
                    <Button variant="secondary" to={MODULE.deck.path}>Open dashboard</Button>
                </div>
            </section>
            {leaders?.length > 0 && (
                <section className="landing-section standings" id="standings">
                    <h2>Leaderboard</h2>
                    <ol>
                        {leaders.map(entry => (
                            <li key={entry.userId} className="row tnum">
                                {entry.rank}<Avatar name={entry.username} size="sm" />
                                <span className="truncate">{entry.username}</span>
                                <span className="spacer" />{fmtNumber(entry.solvedCount)} solved
                            </li>
                        ))}
                        <li><Button variant="ghost" to={MODULE.ascendancy.path} trailingIcon={LuArrowRight}>View standings</Button></li>
                    </ol>
                </section>
            )}
            <section className="landing-section" id="trajectory">
                <h2>Roadmap</h2>
                <div>
                    {TRAJECTORY.map(({phase, items}) => (
                        <details key={phase}>
                            <summary>{phase}</summary>
                            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                        </details>
                    ))}
                </div>
            </section>
            <footer className="row row-between">
                <Logo />
                <Button variant="primary" to={isAuthenticated ? MODULE.deck.path : "/join"} trailingIcon={LuArrowRight}>{isAuthenticated ? "Open dashboard" : "Get started"}</Button>
            </footer>
        </div>
    );
};

export default Genesis;
