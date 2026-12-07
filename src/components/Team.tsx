import { teamData } from '../data/siteData';

export const Team = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
      {teamData.map((member) => (
        <div
          key={member.id}
          className="flex flex-col group text-left"
        >
          {/* Photo Frame with subtle rounded corners */}
          <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition-colors group-hover:border-brand-blue">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Name & Role */}
          <h3 className="text-sm font-bold text-brand-navy leading-snug group-hover:text-brand-blue transition-colors">
            {member.name}
          </h3>
          <p className="text-[11px] font-semibold text-white mb-3">
            {member.role}
          </p>
        </div>
      ))}
    </div>
  );
};
