import React from "react";

function Gallery() {
  const gallery = [
    {
      title: "School Building",
      image:
        "https://images.unsplash.com/photo-1580582932707-520aed937b7b",
    },
    {
      title: "Smart Classroom",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    },
    {
      title: "Science Laboratory",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d",
    },
    {
      title: "Computer Lab",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "Library",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da",
    },
    {
      title: "Sports",
      image:
        "https://images.unsplash.com/photo-1517649763962-0c623066013b",
    },
    {
      title: "Annual Function",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865",
    },
    {
      title: "School Campus",
      image:
        "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a",
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center text-primary fw-bold mb-5">
        School Gallery
      </h2>

      <div className="row">
        {gallery.map((item, index) => (
          <div className="col-lg-3 col-md-6 mb-4" key={index}>
            <div
              className="card shadow border-0 h-100"
              style={{
                transition: "0.4s",
                borderRadius: "15px",
                overflow: "hidden",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="card-img-top"
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body text-center">
                <h5>{item.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;