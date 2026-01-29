
export default function ClarityTable() {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
                <thead>
                    <tr>
                        <th className="w-1/2 p-4 text-xl font-bold text-slate-blue border-b-2 border-slate-blue">
                            Included
                            <span className="block text-sm font-normal text-gray-600 mt-1">Operational & Governance</span>
                        </th>
                        <th className="w-1/2 p-4 text-xl font-bold text-gray-400 border-b-2 border-gray-300">
                            Not Included
                            <span className="block text-sm font-normal text-gray-400 mt-1">Configuration & Code</span>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    <tr>
                        <td className="p-4 bg-white/50 text-charcoal font-medium">Operational Clarity & Ownership</td>
                        <td className="p-4 text-gray-400">System Configuration or Build Work</td>
                    </tr>
                    <tr>
                        <td className="p-4 bg-white/50 text-charcoal font-medium">Workflow Definitions & Handoffs</td>
                        <td className="p-4 text-gray-400">Integrations Coding</td>
                    </tr>
                    <tr>
                        <td className="p-4 bg-white/50 text-charcoal font-medium">Decision Rights & Escalation Paths</td>
                        <td className="p-4 text-gray-400">Payroll Calculations</td>
                    </tr>
                    <tr>
                        <td className="p-4 bg-white/50 text-charcoal font-medium">Adoption Metrics & Hygiene</td>
                        <td className="p-4 text-gray-400">Legal Interpretation</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
