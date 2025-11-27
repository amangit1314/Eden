const FeatureCard = ({
  icon: Icon,
  title,
  description,
  gradient,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}) => (
  <div
    className={`relative group p-8 rounded-2xl bg-linear-to-br ${gradient} border border-white/10 backdrop-blur-sm hover:scale-105 transition-all duration-300 hover:shadow-2xl`}
  >
    <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <Icon className="w-12 h-12 mb-4 text-white/90" />
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/80 leading-relaxed">{description}</p>
  </div>
);

export default FeatureCard;
