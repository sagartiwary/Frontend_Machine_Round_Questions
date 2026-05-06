import React, { useEffect, useState } from "react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 300 ? setIsVisible(true) : setIsVisible(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroolToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi deleniti
        consequuntur magni vero, incidunt veniam sapiente aliquam repellendus
        voluptatibus perspiciatis ipsum doloribus enim numquam ullam officiis
        porro quod. Eveniet perferendis ducimus, cupiditate placeat, quae quam
        fugiat consequatur eius praesentium obcaecati quo animi ea corrupti at
        sit reiciendis mollitia. Excepturi, non facilis? Quaerat ab illo
        delectus cupiditate reiciendis totam quas labore vero omnis natus odit
        perspiciatis at tenetur sit quis rerum, cum officiis! Atque, nihil nemo
        accusamus expedita magni deserunt laudantium labore ad, asperiores saepe
        animi voluptate vitae quae soluta ab tempore dolorem, excepturi ipsum ut
        id odit maxime incidunt deleniti. Corporis fugiat aliquid perspiciatis
        quasi asperiores aliquam, sint hic, officiis harum veritatis quos natus
        recusandae nam facere mollitia. Molestias quia, consequatur culpa
        reprehenderit fugit asperiores fuga ad repudiandae qui ullam sequi
        reiciendis est iure veritatis odio doloribus consequuntur? Fuga dolor
        modi aperiam impedit veritatis aliquam porro quidem, laborum voluptatum
        provident eos, quae enim cupiditate expedita. Quae beatae blanditiis
        atque molestiae dicta temporibus perferendis exercitationem sapiente!
        Amet nostrum dolorum reprehenderit iste recusandae, aperiam autem
        perspiciatis a aliquam culpa tenetur voluptas quo sapiente incidunt
        voluptatibus dignissimos deleniti quis repudiandae excepturi! Architecto
        harum, porro rem dolore consequuntur deserunt tempora. Illum vitae ad
        dicta corrupti consequuntur, quis eligendi veritatis nisi deleniti
        soluta ducimus. Alias quo mollitia assumenda voluptas id? Modi ratione
        obcaecati explicabo magni eius atque necessitatibus, perferendis
        quisquam iste dolore debitis, corporis adipisci sunt nobis natus vero
        quibusdam ipsam nemo ullam officiis? Sunt nobis, minima distinctio magni
        porro aspernatur nemo vel doloribus quia tenetur velit illo adipisci
        esse dicta! Expedita, mollitia dignissimos doloribus repudiandae at
        aspernatur ea nostrum, perspiciatis pariatur esse perferendis fugiat
        omnis error, itaque voluptates? Accusamus amet ducimus quidem sapiente
        quaerat soluta, reiciendis cumque commodi natus exercitationem, culpa
        ipsam, tempora vel ad maiores et fuga repellat. Cupiditate corrupti
        natus neque ab porro aspernatur. Eaque placeat ut hic voluptas, est
        accusantium repellat illum dolore, doloribus temporibus similique a.
        Voluptatum, quam. Corporis unde delectus fugiat dignissimos expedita
        adipisci quos harum aliquid, ut voluptate earum voluptatibus repellat?
        Ullam ducimus natus molestiae. Dolores optio, iure laborum iste fugit
        dolorem, expedita illum itaque vitae doloremque recusandae nisi quis
        officiis, exercitationem debitis blanditiis voluptates quae vel magni.
        Earum in laborum quas eaque esse commodi beatae alias. Itaque minima
        voluptate praesentium animi aliquam repellendus ab sit saepe
        consequatur! Fugiat, atque necessitatibus sint perferendis praesentium
        voluptas eligendi pariatur molestiae perspiciatis alias repudiandae
        voluptatem ab a corporis nobis quisquam, tenetur libero consectetur
        saepe dolorem illo dignissimos. Laboriosam molestias quas aliquam fuga
        odio. Facere iusto laborum quas neque, quibusdam cum ut excepturi eius
        eos et qui saepe accusantium cumque praesentium fugit voluptates!
        Praesentium incidunt ratione, quos facere consectetur tenetur vel
        cupiditate, hic voluptatum, quasi dolorum ipsa aliquid soluta itaque?
        Unde quam molestias odit, obcaecati eaque animi qui fugit molestiae
        voluptas incidunt tempore impedit labore inventore quos optio
        dignissimos? Excepturi sunt repudiandae culpa expedita, laudantium
        voluptatibus voluptatem ullam numquam, hic velit debitis vitae,
        asperiores enim. Iure laudantium mollitia, dolore incidunt porro vel
        necessitatibus asperiores nemo blanditiis explicabo! Id perspiciatis
        enim, veritatis maxime eligendi eos nam dolores error sunt est ipsam,
        quisquam minus cupiditate consectetur, excepturi odio amet. Delectus
        animi ipsum amet ab perferendis similique modi obcaecati dolores,
        impedit temporibus doloribus voluptatum nam error nihil dolorem vel
        quidem? Vel minima dolorem veritatis sit tenetur repellendus iure
        pariatur iusto ea autem provident perspiciatis quia commodi, ullam
        soluta dolor dicta voluptatem ex sunt culpa fugiat corrupti consequatur
        maxime? Deserunt odio illum quidem temporibus vitae maxime a, est
        commodi eos tempore! Ea quaerat minima totam explicabo, quas at dolor
        perspiciatis! Perspiciatis corrupti eaque dolorem quis omnis neque quasi
        molestiae nulla recusandae totam provident tenetur quae iure a vitae
        aliquid quaerat dicta fugit ad, quas, repellat facere possimus, optio
        ut! Repellendus laudantium hic eos itaque nostrum eveniet, molestias et
        adipisci iure eum? Quisquam, deleniti ducimus. Cum ducimus voluptate
        earum ea tenetur dolorem in quos dignissimos distinctio voluptatibus!
        Fugiat aperiam provident voluptatem ipsa officiis illo itaque alias enim
        excepturi porro saepe aut, accusantium libero nesciunt architecto. Error
        eaque neque, a totam sunt beatae iusto magni sequi quo ipsa eligendi
        cumque nostrum nulla mollitia eius! Reiciendis minus est quibusdam
        itaque non rem nisi enim suscipit accusantium incidunt doloremque,
        architecto temporibus molestias ratione vero maiores et debitis? Maxime
        obcaecati error explicabo! Blanditiis officia quaerat aliquid ducimus
        architecto perferendis illum deleniti nostrum in saepe, animi placeat
        itaque excepturi perspiciatis fugiat. Vel ex, modi ipsam nihil laborum
        officia quas distinctio unde labore quos voluptatibus repellendus
        laudantium animi, aliquid, fugiat dolorem incidunt. Et, nam modi,
        distinctio repellendus itaque repudiandae aperiam perspiciatis natus,
        asperiores earum voluptate possimus suscipit quo dolorem neque adipisci
        quis. Sequi beatae, praesentium commodi labore, vitae error molestiae ab
        impedit officia magni excepturi veritatis architecto tempore magnam
        officiis laboriosam iure expedita voluptatibus ipsa cum nisi asperiores
        illo nulla. Culpa aspernatur asperiores et quam nobis eaque, itaque
        architecto dolor reiciendis quae dolorum dolores beatae provident a
        maiores magnam fugiat earum minima, nulla iusto neque, quas ratione
        pariatur laborum! Excepturi iure nostrum voluptatibus. Nobis explicabo
        voluptatem est harum perferendis reprehenderit voluptates nemo incidunt
        nisi exercitationem necessitatibus illo dolorum ad, ipsa ducimus
        delectus porro vero beatae nam ullam rerum. Excepturi minus voluptas
        libero. Deleniti nesciunt fuga dolorem mollitia possimus recusandae
        alias ad dignissimos obcaecati delectus, unde quas reprehenderit quod
        voluptatem ipsam. Tempora earum nesciunt odit natus rerum assumenda,
        perferendis animi molestiae non harum cum eaque recusandae sapiente rem
        excepturi, aliquid commodi temporibus. Neque nisi, blanditiis quos aut
        dolorem consequatur, quaerat eos modi odit eaque quidem ex, repellendus
        dolorum? Error mollitia laboriosam labore at id, placeat doloremque et
        soluta dicta vel, ab accusamus quia, nobis voluptates! Aut error dolore
        corporis omnis porro. A nulla cum vero! Maxime distinctio explicabo,
        enim magnam neque at consectetur aliquid fugiat, totam molestias vitae
        commodi fuga quia animi, facere pariatur eligendi ipsam aut quos.
        Consequuntur, delectus! Amet ut, obcaecati alias neque atque, ullam
        earum quia delectus quod aut nostrum non! Sit voluptatibus enim magni
        nam nulla obcaecati, dignissimos, incidunt aut molestiae beatae magnam
        qui non provident. Error, esse delectus. Commodi ipsam quidem repellat
        inventore iste et, facere dolore blanditiis laboriosam!
      </p>
      <div>
        {isVisible && (
          <button onClick={handleScroolToTop} className="back-top">
            Back To Top
          </button>
        )}
      </div>
    </div>
  );
};

export default BackToTop;
