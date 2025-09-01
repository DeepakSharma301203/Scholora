import p1 from '../../assets/p1.jpg';
function DiscoverSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Changed to a 5-column grid on large screens */}
        <div className="grid grid-cols-1 items-center gap-x-16 gap-y-16 lg:grid-cols-5">
          {/* Text Content: Now takes up 2 of 5 columns */}
          <div className="lg:col-span-2" sccale-80>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Discover <span className="text-blue-600">Yourself</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              At Scholora, we understand that each child is born with unique talents and dreams. As the pioneers of holistic schooling environment, we provide specially curated curriculum along with different co-curricular and extra curricular programs.
            </p>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Our focus is to ignite curiosity, inspire creativity and build confidence so that our students can discover themselves and achieve their true potential.
            </p>
          </div>

          {/* Image Grid: Now takes up 3 of 5 columns */}
          <div className="relative grid grid-cols-1 grid-rows-1 gap-4 lg:col-span-3">
            <img 
                src={p1}
              alt="Students in a group" 
              className="col-span-1 scale-70 row-span-1 h-full w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DiscoverSection;